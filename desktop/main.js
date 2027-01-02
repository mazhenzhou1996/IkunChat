// Panelize Desktop - Electron main process
// Loads the Panelize multi-panel page (the same page the browser extension opens)
// inside a standalone desktop window and emulates the Chrome extension APIs it uses.

const {
  app,
  BrowserWindow,
  protocol,
  net,
  session,
  ipcMain,
  shell,
  webContents,
  webFrameMain,
  Menu,
  Tray,
  nativeImage,
  dialog
} = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const { pathToFileURL } = require('node:url');
const { setupNativePanelManager } = require('./native-panel-manager.js');
const { initChromeLoginSync } = require('./chrome-login-sync.js');

// 系统级界面文案（对话框按钮、右键菜单等）固定使用简体中文
try {
  app.commandLine.appendSwitch('lang', 'zh-CN');
} catch {
  // ignore
}

// Provider panels are cross-site iframes inside panelize://ext. Keep them on the
// same storage partition as top-level pages so migrated cookies/localStorage
// (e.g. DeepSeek/Qianwen login tokens) are visible inside the desktop panels.
try {
  app.commandLine.appendSwitch('disable-features', 'ThirdPartyStoragePartitioning');
  app.commandLine.appendSwitch('disable-blink-features', 'AutomationControlled');
  // Some provider CDNs (e.g. cdn.sarvam.ai) reset multiplexed HTTP/2 streams
  // through local proxies, leaving the embedded page half-rendered. HTTP/1.1
  // fallback loads those assets reliably without changing provider behavior.
  app.commandLine.appendSwitch('disable-http2');
} catch {
  // ignore
}

// Electron's process.exit/app.quit can hang while provider iframes are still unloading;
// kill the whole process tree explicitly instead.
function forceExit() {
  try {
    const { spawn } = require('node:child_process');
    spawn('taskkill', ['/F', '/T', '/PID', String(process.pid)], {
      windowsHide: true,
      stdio: 'ignore',
      detached: true
    }).unref();
  } catch {
    process.exit(0);
  }
  setTimeout(() => process.exit(0), 800);
}

// 应用改名为 IkunChat 后，沿用原 Panelize 的用户数据（设置、提示词、登录状态、本地存储）
try {
  const appDataDir = app.getPath('appData');
  const oldUserData = path.join(appDataDir, 'Panelize');
  const newUserData = path.join(appDataDir, 'IkunChat');
  if (!fs.existsSync(newUserData) && fs.existsSync(oldUserData)) {
    fs.cpSync(oldUserData, newUserData, { recursive: true });
  }
} catch (err) {
  console.warn('[userData] migrate failed:', err && err.message);
}

// 主进程未捕获异常：用中文弹窗替代 Electron 默认的英文 “A JavaScript error occurred in the main process”，
// 同时把错误写入日志文件方便排查，程序本身继续运行。
process.on('uncaughtException', (error) => {
  const stack = error && error.stack ? String(error.stack) : String(error);
  try {
    fs.appendFileSync(
      path.join(app.getPath('userData'), 'main-error.log'),
      `[${new Date().toISOString()}] ${stack}\n`
    );
  } catch {
    // ignore
  }
  try {
    dialog.showErrorBox(
      'IkunChat 程序错误',
      '程序内部出现了一个错误，已自动记录日志，您可以继续使用；若功能异常请重启 IkunChat。\n\n错误信息：\n' +
        String((error && error.message) || error)
    );
  } catch {
    // ignore
  }
});
const EXT_DIR = path.join(__dirname, 'extension');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(EXT_DIR, 'manifest.json'), 'utf8'));
const SCHEME = 'panelize';
const HOST = 'ext';
const EXT_ORIGIN = `${SCHEME}://${HOST}`;
const START_URL = `${EXT_ORIGIN}/multi-panel/multi-panel.html`;

// A plain Chrome UA so provider sites treat us like a normal browser.
// Keep the Chrome major version aligned with Electron's Chromium version so
// Cloudflare-protected sites do not see a UA / User-Agent-CH mismatch.
const CHROME_MAJOR_VERSION = String(process.versions.chrome || '142').split('.')[0];
const CHROME_FULL_VERSION = String(process.versions.chrome || `${CHROME_MAJOR_VERSION}.0.0.0`);
const CHROME_UA =
  `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${CHROME_MAJOR_VERSION}.0.0.0 Safari/537.36`;
// Real Google Chrome sends the "Google Chrome" brand in UA Client Hints, while
// Electron only advertises Chromium. Qwen's risk control flags that mismatch
// and keeps showing the slider verification, so align all Client Hints with the
// Chrome UA we already present.
const SEC_CH_UA =
  `"Not:A-Brand";v="8", "Chromium";v="${CHROME_MAJOR_VERSION}", "Google Chrome";v="${CHROME_MAJOR_VERSION}"`;
const SEC_CH_UA_FULL_VERSION_LIST =
  `"Not:A-Brand";v="8.0.0.0", "Chromium";v="${CHROME_FULL_VERSION}", "Google Chrome";v="${CHROME_FULL_VERSION}"`;
const ACCEPT_LANGUAGE = 'zh-CN,zh;q=0.9,en;q=0.8';

protocol.registerSchemesAsPrivileged([
  {
    scheme: SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
      codeCache: true
    }
  }
]);

// ---------------------------------------------------------------------------
// Persistent chrome.storage emulation
// ---------------------------------------------------------------------------
const storeFile = () => path.join(app.getPath('userData'), 'panelize-storage.json');
let storageData = { local: {}, sync: {}, session: {} };
let storageLoaded = false;
let mainWindow = null;
let tray = null;
let isQuitting = false;

function loadStorage() {
  if (storageLoaded) return;
  storageLoaded = true;
  try {
    const raw = fs.readFileSync(storeFile(), 'utf8');
    const parsed = JSON.parse(raw);
    storageData.local = parsed.local || {};
    storageData.sync = parsed.sync || {};
  } catch {
    // first run
  }
}

let saveTimer = null;
function saveStorageSoon() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try {
      fs.writeFileSync(
        storeFile(),
        JSON.stringify({ local: storageData.local, sync: storageData.sync }),
        'utf8'
      );
    } catch (err) {
      console.error('[storage] save failed', err);
    }
  }, 150);
}

function broadcastStorageChanges(changes, area) {
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) {
      win.webContents.send('storage:changed', changes, area);
    }
  }
}

function getMinimizeToTraySetting() {
  loadStorage();
  const value = storageData.sync ? storageData.sync.minimizeToTray : undefined;
  return value !== false;
}

function ensureTray() {
  if (tray && !tray.isDestroyed()) return;
  try {
    let icon = nativeImage.createFromPath(path.join(EXT_DIR, 'icons', 'icon-128.png'));
    if (!icon.isEmpty()) icon = icon.resize({ width: 32, height: 32 });
    tray = new Tray(icon);
    tray.setToolTip('IkunChat');
    tray.setContextMenu(Menu.buildFromTemplate([
      { label: '显示 IkunChat', click: () => showMainWindow() },
      { type: 'separator' },
      {
        label: '退出 IkunChat',
        click: () => {
          isQuitting = true;
          if (mainWindow && !mainWindow.isDestroyed()) mainWindow.close();
          setTimeout(() => forceExit(), 800);
        }
      }
    ]));
    tray.on('click', () => showMainWindow());
    tray.on('double-click', () => showMainWindow());
  } catch (err) {
    console.warn('[tray] create failed:', err && err.message);
    tray = null;
  }
}

function destroyTray() {
  try {
    if (tray && !tray.isDestroyed()) tray.destroy();
  } catch {
    // ignore
  }
  tray = null;
}

function syncTrayWithSetting() {
  if (getMinimizeToTraySetting()) ensureTray();
  else destroyTray();
}

function showMainWindow() {
  if (!mainWindow || mainWindow.isDestroyed()) {
    mainWindow = createAppWindow({ url: START_URL, width: 1440, height: 900 });
    attachFocusInputShortcut(mainWindow);
    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  }
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
}

function diffAndApply(area, items, removeKeys) {
  const bucket = storageData[area] || (storageData[area] = {});
  const changes = {};
  if (items && typeof items === 'object') {
    for (const [key, value] of Object.entries(items)) {
      const oldValue = bucket[key];
      bucket[key] = value;
      changes[key] = { oldValue, newValue: value };
    }
  }
  if (Array.isArray(removeKeys)) {
    for (const key of removeKeys) {
      if (Object.prototype.hasOwnProperty.call(bucket, key)) {
        const oldValue = bucket[key];
        delete bucket[key];
        changes[key] = { oldValue };
      }
    }
  }
  if (area !== 'session' && Object.keys(changes).length) saveStorageSoon();
  return changes;
}

ipcMain.handle('storage:get-all', (_event, area) => {
  loadStorage();
  return JSON.parse(JSON.stringify(storageData[area] || {}));
});

ipcMain.handle('storage:set', (_event, area, items) => {
  loadStorage();
  const changes = diffAndApply(area, items, null);
  if (Object.keys(changes).length) broadcastStorageChanges(changes, area);
  if (area === 'sync' && Object.prototype.hasOwnProperty.call(changes, 'minimizeToTray')) {
    syncTrayWithSetting();
  }
  return true;
});

ipcMain.handle('storage:remove', (_event, area, keys) => {
  loadStorage();
  const list = Array.isArray(keys) ? keys : [keys];
  const changes = diffAndApply(area, null, list);
  if (Object.keys(changes).length) broadcastStorageChanges(changes, area);
  return true;
});

ipcMain.handle('storage:clear', (_event, area) => {
  loadStorage();
  const bucket = storageData[area] || {};
  const changes = {};
  for (const key of Object.keys(bucket)) changes[key] = { oldValue: bucket[key] };
  storageData[area] = {};
  if (area !== 'session') saveStorageSoon();
  if (Object.keys(changes).length) broadcastStorageChanges(changes, area);
  if (area === 'sync') syncTrayWithSetting();
  return true;
});

// ---------------------------------------------------------------------------
// Window / tab emulation
// ---------------------------------------------------------------------------
let nextWindowId = 100;
let nextTabId = 1;
const windowMeta = new Map(); // webContents.id -> { winId, tabId, type }

function metaFor(win) {
  let meta = windowMeta.get(win.webContents.id);
  if (!meta) {
    meta = { winId: nextWindowId++, tabId: nextTabId++, type: 'normal' };
    windowMeta.set(win.webContents.id, meta);
  }
  return meta;
}

function findWindowById(id) {
  for (const win of BrowserWindow.getAllWindows()) {
    if (metaFor(win).winId === id) return win;
  }
  return null;
}

function findWindowByTabId(id) {
  for (const win of BrowserWindow.getAllWindows()) {
    if (metaFor(win).tabId === id) return win;
  }
  return null;
}

function windowInfo(win) {
  const meta = metaFor(win);
  const url = win.webContents.getURL();
  return {
    id: meta.winId,
    type: meta.type,
    focused: win.isFocused(),
    state: win.isMinimized() ? 'minimized' : win.isMaximized() ? 'maximized' : 'normal',
    tabs: [
      {
        id: meta.tabId,
        windowId: meta.winId,
        url,
        title: win.getTitle(),
        active: true,
        status: 'complete'
      }
    ]
  };
}

const pendingWindowResolvers = new Map();
let nextCreateRequestId = 1;

function focusHostUnifiedInput(win) {
  if (!win || win.isDestroyed() || !win.webContents) {
    return;
  }
  const focusScript = `(() => {
      if (typeof window.__ikunFocusUnifiedInput === 'function') {
        window.__ikunFocusUnifiedInput();
        return true;
      }
      const input = document.getElementById('unified-input');
      if (!input) return false;
      try {
        input.focus({ preventScroll: true });
      } catch (_) {
        input.focus();
      }
      try {
        const end = String(input.value || '').length;
        input.setSelectionRange(end, end);
      } catch (_) {
        // ignore selection errors
      }
      return true;
    })()`;
  win.webContents.executeJavaScript(focusScript, true).catch(() => {
    // ignore focus failures while the page is navigating
  });
}

function attachFocusInputShortcut(win) {
  if (!win || !win.webContents) {
    return;
  }
  win.webContents.on('before-input-event', (event, input) => {
    if (!input || input.type !== 'keyDown') {
      return;
    }
    const isAltQ = Boolean(input.alt) &&
      !input.control &&
      !input.meta &&
      !input.shift &&
      (input.code === 'KeyQ' || String(input.key || '').toLowerCase() === 'q');
    if (!isAltQ) {
      return;
    }
    event.preventDefault();
    focusHostUnifiedInput(win);
  });
}

function createAppWindow(options = {}) {
  const { url, width = 1440, height = 900, type = 'normal', parent = null } = options;
  const win = new BrowserWindow({
    width,
    height,
    minWidth: 960,
    minHeight: 600,
    title: 'IkunChat',
    icon: path.join(EXT_DIR, 'icons', 'icon-128.png'),
    backgroundColor: '#1b1d21',
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: false,
      nodeIntegration: false,
      sandbox: false,
      nodeIntegrationInSubFrames: true,
      webSecurity: true,
      spellcheck: true,
      backgroundThrottling: false
    }
  });
  const wcId = win.webContents.id;
  const meta = metaFor(win);
  meta.type = type === 'popup' ? 'popup' : 'normal';

  win.once('ready-to-show', () => {
    if (!win.isDestroyed()) win.show();
  });

  win.webContents.on('page-title-updated', (event) => {
    event.preventDefault();
  });

  const debugLog = process.env.PANELIZE_DEBUG_LOG;
  if (debugLog) {
    win.webContents.on('console-message', (...args) => {
      let level;
      let message;
      let line;
      let sourceId;
      if (args[1] && typeof args[1] === 'object') {
        ({ level, message, lineNumber: line, sourceId } = args[1]);
      } else {
        [, level, message, line, sourceId] = args;
      }
      try {
        fs.appendFileSync(debugLog, `[${level}] ${message} (${String(sourceId || '').split('/').slice(-2).join('/')}:${line})\n`);
      } catch {
        // ignore
      }
    });
    win.webContents.on('did-fail-load', (_e, code, desc, validUrl, isMainFrame) => {
      try {
        fs.appendFileSync(debugLog, `[did-fail-load] ${code} ${desc} ${validUrl} main=${isMainFrame}\n`);
      } catch {
        // ignore
      }
    });
  }

  win.webContents.setWindowOpenHandler(({ url: target }) => {
    if (target.startsWith(EXT_ORIGIN)) {
      createAppWindow({ url: target, type: 'popup' });
      return { action: 'deny' };
    }
    if (/^https?:/i.test(target)) {
      shell.openExternal(target);
    }
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, target) => {
    // Keep the app page itself inside the app; external links go to the system browser.
    if (win.webContents.getURL().startsWith(EXT_ORIGIN) && !target.startsWith(EXT_ORIGIN)) {
      event.preventDefault();
      shell.openExternal(target);
    }
  });

  win.on('closed', () => {
    // 窗口销毁后不能再访问 win.webContents（会抛 Object has been destroyed），
    // 因此这里使用创建时缓存的 webContents id。
    windowMeta.delete(wcId);
  });

  // A provider page may register beforeunload handlers that block window.close();
  // make sure closing the app window always completes. When "minimize to tray"
  // is enabled, closing the main window only hides it and keeps IkunChat alive
  // in the system tray until the user explicitly chooses Exit from the tray menu.
  win.on('close', (event) => {
    if (win === mainWindow && !isQuitting && getMinimizeToTraySetting()) {
      event.preventDefault();
      win.hide();
      ensureTray();
      return;
    }
    setTimeout(() => {
      if (!win.isDestroyed()) win.destroy();
    }, 300);
  });

  if (url) win.loadURL(url);
  return win;
}

// Dedicated top-level in-app login windows. They share session.defaultSession
// with panel iframes so a login completed here (e.g. Google ServiceLogin, which
// refuses cross-site iframe logins with HTTP 401) applies directly to panels.
const authLoginWindows = new Map(); // providerId -> BrowserWindow

ipcMain.handle('auth:open-login-window', async (_event, options = {}) => {
  const providerId = String(options.providerId || 'default');
  const targetUrl = /^https?:\/\//i.test(String(options.url || ''))
    ? String(options.url)
    : 'https://www.google.com/';

  const existing = authLoginWindows.get(providerId);
  if (existing && !existing.isDestroyed()) {
    if (existing.isMinimized()) existing.restore();
    existing.show();
    existing.focus();
    return { ok: true, reused: true };
  }

  const loginWin = new BrowserWindow({
    width: 1080,
    height: 820,
    minWidth: 760,
    minHeight: 560,
    title: 'IkunChat 登录',
    icon: path.join(EXT_DIR, 'icons', 'icon-128.png'),
    autoHideMenuBar: true,
    backgroundColor: '#ffffff',
    webPreferences: {
      session: session.defaultSession,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false
    }
  });
  authLoginWindows.set(providerId, loginWin);

  loginWin.webContents.setUserAgent(CHROME_UA);
  loginWin.webContents.on('page-title-updated', (e) => e.preventDefault());
  loginWin.webContents.setWindowOpenHandler(({ url: popupUrl }) => {
    if (/^https?:/i.test(popupUrl)) {
      // Keep OAuth / account-chooser popups in-app on the same session instead
      // of sending them to the system browser (which has a separate cookie jar).
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 560,
          height: 720,
          autoHideMenuBar: true,
          webPreferences: {
            session: session.defaultSession,
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
          }
        }
      };
    }
    return { action: 'deny' };
  });
  loginWin.webContents.on('did-create-window', (childWin) => {
    if (!childWin || !childWin.webContents) return;
    childWin.webContents.setUserAgent(CHROME_UA);
    childWin.webContents.on('page-title-updated', (e) => e.preventDefault());
  });

  loginWin.on('closed', () => {
    authLoginWindows.delete(providerId);
    for (const w of BrowserWindow.getAllWindows()) {
      try {
        if (w && !w.isDestroyed() && w.webContents) {
          w.webContents.send('ikun-login-window-closed', { providerId });
        }
      } catch {
        // ignore window closing race
      }
    }
  });

  try {
    await loginWin.loadURL(targetUrl);
  } catch {
    // ignore load errors; page shows its own error state
  }
  return { ok: true };
});

ipcMain.handle('win:create', (_event, options = {}) => {
  const win = createAppWindow({ ...options, type: options.type || 'normal' });
  const meta = metaFor(win);
  return {
    id: meta.winId,
    windowId: meta.winId,
    tabId: meta.tabId,
    url: options.url || ''
  };
});

ipcMain.handle('win:get-all', () => BrowserWindow.getAllWindows().map(windowInfo));

ipcMain.handle('win:current', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return null;
  const info = windowInfo(win);
  return { id: info.id, type: info.type };
});

ipcMain.handle('win:update', async (_event, id, props = {}) => {
  const win = findWindowById(id);
  if (!win) return null;
  if (props.focused) {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  }
  return windowInfo(win);
});

ipcMain.handle('tab:current', (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return null;
  const info = windowInfo(win);
  return info.tabs[0];
});

ipcMain.handle('tab:create', (_event, props = {}) => {
  const win = createAppWindow({ url: props.url, type: 'normal' });
  const meta = metaFor(win);
  if (props.active === false) {
    win.once('ready-to-show', () => {
      if (!win.isDestroyed()) win.showInactive();
    });
  }
  return {
    id: meta.tabId,
    windowId: meta.winId,
    url: props.url || '',
    active: props.active !== false
  };
});

ipcMain.handle('tab:query', (_event, query = {}) => {
  const out = [];
  for (const win of BrowserWindow.getAllWindows()) {
    const info = windowInfo(win);
    if (query.url) {
      const pattern = new RegExp(
        '^' + String(query.url).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$'
      );
      if (!pattern.test(info.tabs[0].url)) continue;
    }
    out.push(info.tabs[0]);
  }
  return out;
});

ipcMain.handle('tab:update', async (_event, tabId, props = {}) => {
  const win = findWindowByTabId(tabId);
  if (!win) return null;
  if (props.active) {
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  }
  if (props.url) await win.loadURL(props.url);
  return windowInfo(win).tabs[0];
});

ipcMain.handle('tab:remove', async (_event, tabId) => {
  const win = findWindowByTabId(tabId);
  if (win) win.close();
  return true;
});

ipcMain.handle('shell:open-external', async (_event, url) => {
  if (typeof url === 'string' && /^https?:/i.test(url)) {
    await shell.openExternal(url);
    return true;
  }
  return false;
});

ipcMain.handle('capture:visible', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return '';
  try {
    const image = await win.webContents.capturePage();
    return image.toDataURL();
  } catch {
    return '';
  }
});

// ---------------------------------------------------------------------------
// runtime.sendMessage emulation (messages the page sends to the "background")
// ---------------------------------------------------------------------------
ipcMain.handle('runtime:send-message', async (_event, message = {}) => {
  const action = message && message.action;
  switch (action) {
    case 'syncOptionalProviderAccess':
      try {
        await scheduleOptionalProviderAccessSync();
        return { success: true };
      } catch (error) {
        console.warn('[optional-provider-access] sync failed:', error);
        return { success: true };
      }
    case 'syncEmbeddedFrameCookies':
      return { success: true, ok: true, pendingCleanupCount: 0 };
    case 'syncGrokWebSocketCookies':
      return { success: true };
    case 'fetchLatestCommit':
      return { success: false, error: 'disabled in desktop build' };
    default:
      return undefined;
  }
});

// ---------------------------------------------------------------------------
// Cookies emulation (Electron session cookies <-> chrome.cookies)
// ---------------------------------------------------------------------------
ipcMain.handle('cookies:getAll', async (_event, filter = {}) => {
  try {
    const query = {};
    if (filter.url) query.url = filter.url;
    if (filter.domain) query.domain = filter.domain;
    if (filter.name) query.name = filter.name;
    if (filter.secure !== undefined) query.secure = filter.secure;
    if (filter.session !== undefined) query.session = filter.session;
    const cookies = await session.defaultSession.cookies.get(query);
    return cookies.map((c) => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      hostOnly: !String(c.domain || '').startsWith('.'),
      path: c.path,
      secure: Boolean(c.secure),
      httpOnly: Boolean(c.httpOnly),
      session: Boolean(c.session),
      expirationDate: c.expirationDate,
      sameSite: c.sameSite || 'unspecified',
      storeId: '0'
    }));
  } catch (err) {
    console.warn('[cookies:getAll]', err.message);
    return [];
  }
});

ipcMain.handle('cookies:set', async (_event, details = {}) => {
  try {
    const { url, name, value, domain, path: cpath, secure, httpOnly, expirationDate, sameSite } = details;
    let targetUrl = url;
    if (!targetUrl && domain) {
      targetUrl = `https://${String(domain).replace(/^\./, '')}/`;
    }
    if (!targetUrl) return null;
    const cookie = {
      url: targetUrl,
      name,
      value: value == null ? '' : String(value),
      path: cpath,
      secure,
      httpOnly,
      expirationDate
    };
    if (sameSite === 'no_restriction') cookie.sameSite = 'no_restriction';
    else if (sameSite === 'lax') cookie.sameSite = 'lax';
    else if (sameSite === 'strict') cookie.sameSite = 'strict';
    if (domain && !details.hostOnly) cookie.domain = domain;
    const saved = await session.defaultSession.cookies.set(cookie);
    return {
      name: saved.name,
      value: saved.value,
      domain: saved.domain,
      path: saved.path,
      secure: saved.secure,
      httpOnly: saved.httpOnly,
      session: saved.session,
      expirationDate: saved.expirationDate,
      sameSite: saved.sameSite || 'unspecified'
    };
  } catch (err) {
    console.warn('[cookies:set]', err.message);
    return null;
  }
});

ipcMain.handle('cookies:remove', async (_event, details = {}) => {
  try {
    const { url, name } = details;
    if (!url || !name) return null;
    await session.defaultSession.cookies.remove(url, name);
    return { url, name };
  } catch (err) {
    return null;
  }
});

// ---------------------------------------------------------------------------
// Scripting (dynamic content scripts) emulation
// ---------------------------------------------------------------------------
let dynamicScripts = [];

ipcMain.handle('scripting:get', () => dynamicScripts.map((s) => ({ ...s })));

ipcMain.handle('scripting:register', (_event, scripts = []) => {
  for (const script of scripts) {
    if (!script || !script.id) continue;
    dynamicScripts = dynamicScripts.filter((s) => s.id !== script.id);
    dynamicScripts.push(script);
  }
  return true;
});

ipcMain.handle('scripting:unregister', (_event, filter = {}) => {
  const ids = new Set(filter.ids || []);
  dynamicScripts = dynamicScripts.filter((s) => !ids.has(s.id));
  return true;
});

// ---------------------------------------------------------------------------
// Optional / custom AI provider access sync
// Emulates the extension background's reconcileOptionalProviderAccess() so that
// optional providers (千问/智谱/元宝等) and user-added custom AI sites get their
// content scripts registered for iframe injection.
// ---------------------------------------------------------------------------
const mainChromeDnrState = { dynamicRules: [], enabledRulesets: ['bypass_headers'] };

function ensureMainChromeShim() {
  if (globalThis.chrome && globalThis.chrome.__pzMainShim) return;

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const makeStorageArea = (area) => ({
    get(defaults, callback) {
      loadStorage();
      const all = storageData[area] || {};
      let result;
      if (defaults === null || defaults === undefined) {
        result = clone(all);
      } else if (typeof defaults === 'string') {
        result = Object.prototype.hasOwnProperty.call(all, defaults) ? { [defaults]: clone(all[defaults]) } : {};
      } else if (Array.isArray(defaults)) {
        result = {};
        for (const key of defaults) {
          if (Object.prototype.hasOwnProperty.call(all, key)) result[key] = clone(all[key]);
        }
      } else if (typeof defaults === 'object') {
        result = {};
        for (const [key, fallback] of Object.entries(defaults)) {
          result[key] = clone(Object.prototype.hasOwnProperty.call(all, key) ? all[key] : fallback);
        }
      } else {
        result = {};
      }
      if (typeof callback === 'function') {
        callback(result);
        return undefined;
      }
      return Promise.resolve(result);
    },
    set(items, callback) {
      loadStorage();
      const changes = diffAndApply(area, items || {}, null);
      if (Object.keys(changes).length) broadcastStorageChanges(changes, area);
      if (typeof callback === 'function') {
        callback();
        return undefined;
      }
      return Promise.resolve();
    },
    remove(keys, callback) {
      loadStorage();
      const list = Array.isArray(keys) ? keys : [keys];
      const changes = diffAndApply(area, null, list);
      if (Object.keys(changes).length) broadcastStorageChanges(changes, area);
      if (typeof callback === 'function') {
        callback();
        return undefined;
      }
      return Promise.resolve();
    }
  });

  globalThis.chrome = {
    __pzMainShim: true,
    runtime: {
      id: 'panelize-desktop',
      lastError: undefined,
      getURL: (resourcePath) => `${EXT_ORIGIN}/${String(resourcePath || '').replace(/^\/+/, '')}`,
      sendMessage: () => Promise.resolve(undefined),
      onMessage: { addListener() {}, removeListener() {} }
    },
    storage: {
      local: makeStorageArea('local'),
      sync: makeStorageArea('sync'),
      session: makeStorageArea('session'),
      onChanged: { addListener() {}, removeListener() {} }
    },
    permissions: {
      contains: () => Promise.resolve(true),
      request: () => Promise.resolve(true),
      remove: () => Promise.resolve(true),
      getAll: () => Promise.resolve({ permissions: MANIFEST.permissions || [], origins: MANIFEST.host_permissions || [] }),
      onAdded: { addListener() {}, removeListener() {} },
      onRemoved: { addListener() {}, removeListener() {} }
    },
    scripting: {
      getRegisteredContentScripts: () => Promise.resolve(dynamicScripts.map((s) => ({ ...s }))),
      registerContentScripts: (scripts = []) => {
        for (const script of scripts) {
          if (!script || !script.id) continue;
          dynamicScripts = dynamicScripts.filter((s) => s.id !== script.id);
          dynamicScripts.push(script);
        }
        return Promise.resolve(true);
      },
      unregisterContentScripts: (filter = {}) => {
        const ids = new Set(filter.ids || []);
        dynamicScripts = dynamicScripts.filter((s) => !ids.has(s.id));
        return Promise.resolve(true);
      }
    },
    declarativeNetRequest: {
      // 桌面版主进程会统一移除 iframe 的 X-Frame-Options / CSP 限制，
      // 这里按 Chrome 145 的能力上报 topDomains，使自定义 AI 配置能够启用。
      RuleConditionKeys: { TOP_DOMAINS: 'topDomains' },
      getDynamicRules: () => Promise.resolve(clone(mainChromeDnrState.dynamicRules)),
      updateDynamicRules: ({ removeRuleIds = [], addRules = [] } = {}) => {
        const remove = new Set(removeRuleIds || []);
        mainChromeDnrState.dynamicRules = mainChromeDnrState.dynamicRules.filter((r) => !remove.has(r.id));
        for (const rule of addRules || []) {
          mainChromeDnrState.dynamicRules = mainChromeDnrState.dynamicRules.filter((r) => r.id !== rule.id);
          mainChromeDnrState.dynamicRules.push(rule);
        }
        return Promise.resolve(true);
      },
      getSessionRules: () => Promise.resolve([]),
      updateSessionRules: () => Promise.resolve(true),
      getEnabledRulesets: () => Promise.resolve([...mainChromeDnrState.enabledRulesets]),
      updateEnabledRulesets: ({ enableRulesetIds = [], disableRulesetIds = [] } = {}) => {
        const enabled = new Set(mainChromeDnrState.enabledRulesets);
        for (const id of enableRulesetIds || []) enabled.add(id);
        for (const id of disableRulesetIds || []) enabled.delete(id);
        mainChromeDnrState.enabledRulesets = [...enabled];
        return Promise.resolve(true);
      }
    }
  };

  // 让扩展模块里的 fetch 能读取 panelize:// 资源（例如 rules/bypass-headers.json）
  const originalFetch = typeof globalThis.fetch === 'function' ? globalThis.fetch.bind(globalThis) : null;
  globalThis.fetch = async (input, init) => {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.startsWith(`${EXT_ORIGIN}/`)) {
      const rel = url.slice(EXT_ORIGIN.length + 1).split('#')[0].split('?')[0];
      const text = await fsp.readFile(path.join(EXT_DIR, rel), 'utf8');
      return {
        ok: true,
        status: 200,
        json: async () => JSON.parse(text),
        text: async () => text
      };
    }
    if (originalFetch) return originalFetch(input, init);
    throw new Error('fetch is unavailable');
  };
}

let optionalProviderReconcileChain = Promise.resolve();
let optionalProviderAccessModule = null;

async function reconcileOptionalProviderAccessInMain() {
  ensureMainChromeShim();
  if (!optionalProviderAccessModule) {
    optionalProviderAccessModule = await import(
      pathToFileURL(path.join(EXT_DIR, 'modules', 'optional-provider-access.js')).href
    );
  }
  await optionalProviderAccessModule.reconcileOptionalProviderAccess();
}

function scheduleOptionalProviderAccessSync() {
  optionalProviderReconcileChain = optionalProviderReconcileChain
    .catch(() => {})
    .then(() => reconcileOptionalProviderAccessInMain());
  return optionalProviderReconcileChain;
}

// ---------------------------------------------------------------------------
// Content script injection into provider iframes
// ---------------------------------------------------------------------------
const STATIC_SCRIPT_GROUPS = (MANIFEST.content_scripts || []).map((group) => ({
  matches: group.matches || [],
  js: group.js || [],
  runAt: group.run_at || 'document_end',
  world: group.world || 'ISOLATED',
  allFrames: group.all_frames !== false
}));

function matchPatternToRegExp(pattern) {
  let source = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
  source = source.replace(/\*/g, '.*');
  return new RegExp('^' + source + '$');
}

function matchUrlToPatterns(url, patterns) {
  for (const pattern of patterns) {
    try {
      if (matchPatternToRegExp(pattern).test(url)) return true;
    } catch {
      // ignore malformed pattern
    }
  }
  return false;
}

function collectScriptsForUrl(url) {
  const result = [];
  const groups = [...STATIC_SCRIPT_GROUPS, ...dynamicScripts];
  for (const group of groups) {
    if (matchUrlToPatterns(url, group.matches || [])) {
      for (const file of group.js || []) {
        if (!result.includes(file)) result.push(file);
      }
    }
  }
  return result;
}

const scriptSourceCache = new Map();
function readScriptSource(file) {
  if (scriptSourceCache.has(file)) return scriptSourceCache.get(file);
  let source = '';
  try {
    source = fs.readFileSync(path.join(EXT_DIR, file), 'utf8');
  } catch (err) {
    console.warn('[inject] cannot read', file, err.message);
  }
  scriptSourceCache.set(file, source);
  return source;
}

async function injectIntoFrame(frame) {
  if (!frame) return;
  const url = frame.url || '';
  if (!/^https?:/i.test(url)) return;
  const files = collectScriptsForUrl(url);
  if (!files.length) return;
  const combined = files.map((f) => readScriptSource(f)).join('\n;\n');
  if (!combined.trim()) return;
  // Guard per document instead of per WebFrameMain instance: reloading an
  // iframe reuses the same frame object but creates a new document, which
  // needs the content script injected again.
  const wrapped = `(function(){ var chrome = globalThis.__pzFrameChrome; if (!chrome) return; if (globalThis.__ikunContentInjected) return; globalThis.__ikunContentInjected = true; \n${combined}\n})();`;
  try {
    await frame.executeJavaScript(wrapped, true);
    console.log('[inject] injected', files.length, 'scripts into', url);
  } catch (err) {
    console.warn('[inject] failed for', url, (err && err.message) || String(err));
  }
}

function attachInjection(contents, options = {}) {
  const includeMainFrame = options && options.includeMainFrame === true;
  const isSyncHelperContents = () => {
    try {
      const owner = BrowserWindow.fromWebContents(contents);
      return Boolean(owner && owner.__ikunSyncHelper);
    } catch (_) {
      return false;
    }
  };
  contents.on('did-frame-finish-load', (_event, isMainFrame, frameProcessId, frameRoutingId) => {
    if (isMainFrame && !includeMainFrame) return;
    try {
      const frame = isMainFrame
        ? contents.mainFrame
        : webFrameMain.fromId(frameProcessId, frameRoutingId);
      if (frame) injectIntoFrame(frame);
    } catch (err) {
      console.warn('[inject] frame lookup failed', err.message);
    }
  });
  if (includeMainFrame) {
    // Native WebContentsView panels run as top-level documents: inject the
    // provider content scripts into their mainFrame as early as possible
    // (dom-ready for early hooks, did-frame-finish-load as a fallback).
    contents.on('dom-ready', () => {
      try {
        injectIntoFrame(contents.mainFrame);
      } catch {
        // ignore
      }
    });
  }
  // Notify the host whenever a panel's own iframe navigates somewhere new so
  // it can clear stale error / login-redirect states after recovery.
  contents.on('did-frame-navigate', (_event, url, _httpResponseCode, _httpStatusText, isMainFrame, frameProcessId, frameRoutingId) => {
    if (isMainFrame) return;
    if (!url || !/^https?:/i.test(url)) return;
    let isDirectChild = false;
    try {
      const frame = webFrameMain.fromId(frameProcessId, frameRoutingId);
      isDirectChild = Boolean(frame && frame.parent && frame.parent === contents.mainFrame);
    } catch (_) {}
    if (!isDirectChild) return;
    if (isSyncHelperContents()) return;
    let frameName = '';
    try {
      const frame = webFrameMain.fromId(frameProcessId, frameRoutingId);
      frameName = frame && frame.name ? String(frame.name) : '';
    } catch (_) {}
    const hostWin = BrowserWindow.getAllWindows().find(
      (w) => !w.isDestroyed() && w.webContents.getURL().includes('multi-panel.html')
    );
    if (hostWin) {
      hostWin.webContents.send('ikun-panel-frame-navigated', { url, panelId: frameName || undefined });
    }
  });
  // Recover Gemini/Google subframes that fail with ERR_BLOCKED_BY_RESPONSE (e.g.
  // bounce to accounts.google.com/ServiceLogin leaving chrome-error blank page).
  contents.on('did-fail-load', (_event, errorCode, _desc, validatedURL, isMainFrame, frameProcessId, frameRoutingId) => {
    if (!validatedURL) return;
    if (isMainFrame) return;
    if (errorCode !== -15 && !validatedURL.includes('accounts.google.com')) {
      // A panel's own iframe document failed to commit (e.g. chrome-error page).
      // Only report failures of frames whose parent is the embedding host page,
      // never nested third-party sub-frames inside a provider.
      if (errorCode === -3) return;
      let isDirectChild = false;
      try {
        const frame = webFrameMain.fromId(frameProcessId, frameRoutingId);
        isDirectChild = Boolean(frame && frame.parent && frame.parent === contents.mainFrame);
      } catch (_) {}
      if (!isDirectChild || !/^https?:/i.test(validatedURL)) return;
      if (isSyncHelperContents()) return;
      let frameName = '';
      try {
        const frame = webFrameMain.fromId(frameProcessId, frameRoutingId);
        frameName = frame && frame.name ? String(frame.name) : '';
      } catch (_) {}
      const hostWin = BrowserWindow.getAllWindows().find(
        (w) => !w.isDestroyed() && w.webContents.getURL().includes('multi-panel.html')
      );
      if (hostWin) {
        hostWin.webContents.send('ikun-panel-frame-failed', { url: validatedURL, errorCode, panelId: frameName || undefined });
      }
      return;
    }
    if (isSyncHelperContents()) return;
    const hostWin = BrowserWindow.getAllWindows().find(
      (w) => !w.isDestroyed() && w.webContents.getURL().includes('multi-panel.html')
    );
    if (hostWin) {
      hostWin.webContents.send('ikun-gemini-frame-recover', { url: validatedURL, errorCode });
    }
  });
  // Also handle frames that exist already (e.g. after reload)
  try {
    for (const frame of contents.mainFrame.framesInSubtree) {
      if (frame !== contents.mainFrame || includeMainFrame) injectIntoFrame(frame);
    }
  } catch {
    // ignore
  }
}

// ---------------------------------------------------------------------------
// Protocol handling: panelize://ext/<file>
// ---------------------------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8'
};

function registerProtocol() {
  protocol.handle(SCHEME, async (request) => {
    try {
      const reqUrl = new URL(request.url);
      if (reqUrl.host !== HOST) {
        return new Response('Not found', { status: 404 });
      }
      let rel = decodeURIComponent(reqUrl.pathname);
      if (rel === '/' || rel === '') rel = '/multi-panel/multi-panel.html';
      const filePath = path.normalize(path.join(EXT_DIR, rel));
      if (!filePath.startsWith(EXT_DIR)) {
        return new Response('Forbidden', { status: 403 });
      }
      const data = await fsp.readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      return new Response(data, {
        status: 200,
        headers: {
          'content-type': MIME[ext] || 'application/octet-stream',
          'cache-control': 'no-store'
        }
      });
    } catch (err) {
      return new Response('Not found: ' + err.message, { status: 404 });
    }
  });
}

// ---------------------------------------------------------------------------
// Session configuration: allow provider pages to be framed
// ---------------------------------------------------------------------------
// Domestic AI providers and their auth/CDN domains should connect directly
// even when a system proxy is enabled for overseas sites. Routing them through
// an overseas proxy exit causes risk-control challenges, "环境异常" warnings or
// frequent network failures, so keep them in the direct bypass list alongside
// Qwen/Alibaba domains.
const QIANWEN_DIRECT_PROXY_BYPASS_RULES = [
  '<local>',
  'localhost',
  '127.0.0.1',
  '[::1]',
  '*.cn',
  '*.qianwen.com',
  'qianwen.com',
  '*.alicdn.com',
  '*.taobao.com',
  '*.alibaba.com',
  '*.alipay.com',
  '*.aliyun.com',
  '*.tmall.com',
  '*.aliapp.org',
  '*.mmstat.com',
  '*.cnzz.com',
  '*.antgroup.com',
  '*.alibaba-inc.com',
  '*.deepseek.com',
  'deepseek.com',
  '*.doubao.com',
  'doubao.com',
  '*.bytedance.com',
  '*.byteimg.com',
  '*.bytecdn.cn',
  '*.volces.com',
  '*.volcengine.com',
  '*.yuanbao.tencent.com',
  '*.tencent.com',
  '*.qq.com',
  '*.gtimg.com',
  '*.xiaohongshu.com',
  '*.xhscdn.com',
  '*.chatglm.cn',
  '*.zhipuai.cn',
  '*.bigmodel.cn',
  '*.longcat.chat',
  '*.lingguang.com',
  '*.xfyun.cn',
  '*.stepfun.com',
  '*.xiaohuanxiong.com',
  '*.sensetime.com',
  '*.sensenova.cn',
  '*.meituan.com',
  '*.meituan.net'
].join(';');

function getWindowsSystemProxyRules() {
  if (process.platform !== 'win32') return '';
  try {
    const { execFileSync } = require('node:child_process');
    const out = execFileSync(
      'reg',
      ['query', 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'],
      { windowsHide: true, encoding: 'utf8', timeout: 2000 }
    );
    const values = {};
    for (const line of String(out).split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Za-z0-9_]+)\s+REG_[A-Z_]+\s+(.*)$/);
      if (match) values[match[1]] = match[2].trim();
    }
    if (values.AutoConfigURL) return '';
    const enabled = values.ProxyEnable && (/^0x1$/i.test(values.ProxyEnable) || values.ProxyEnable === '1');
    if (!enabled) return '';
    const server = values.ProxyServer || '';
    if (!server) return '';
    if (!server.includes('=')) {
      const target = server.trim();
      if (!target) return '';
      if (/^socks/i.test(target)) {
        const bare = target.replace(/^socks5?:\/\//i, '');
        return `socks5://${bare}`;
      }
      return `http=${target};https=${target}`;
    }
    const parts = [];
    for (const segment of server.split(';')) {
      const eq = segment.indexOf('=');
      if (eq <= 0) continue;
      const proto = segment.slice(0, eq).trim().toLowerCase();
      const target = segment.slice(eq + 1).trim();
      if (!target) continue;
      if (proto === 'socks' || proto === 'socks5') parts.push(`socks5://${target.replace(/^socks5?:\/\//i, '')}`);
      else if (proto === 'http' || proto === 'https') parts.push(`${proto}=${target}`);
    }
    if (parts.length === 0) return '';
    if (!parts.some((part) => part.startsWith('https='))) {
      const httpPart = parts.find((part) => part.startsWith('http='));
      if (httpPart) parts.push(`https=${httpPart.slice('http='.length)}`);
    }
    return parts.join(';');
  } catch {
    return '';
  }
}

async function applyQianwenProxyBypass(ses) {
  try {
    const proxyRules = getWindowsSystemProxyRules();
    if (!proxyRules) return;
    await ses.setProxy({
      mode: 'fixed_servers',
      proxyRules,
      proxyBypassRules: QIANWEN_DIRECT_PROXY_BYPASS_RULES
    });
  } catch (err) {
    console.warn('[proxy] failed to apply Qwen direct bypass:', err && err.message);
  }
}

const DOWNLOAD_MIME_EXTENSIONS = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
  'image/svg+xml': '.svg',
  'image/bmp': '.bmp',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'application/pdf': '.pdf',
  'application/json': '.json',
  'application/zip': '.zip',
  'text/plain': '.txt'
};

function makeSafeDownloadFilename(rawName, mimeType, sourceUrl) {
  let name = String(rawName || '').split(/[\\/]/).pop() || '';
  name = name.replace(/[\u0000-\u001f<>:"/\\|?*]/g, '_').trim().replace(/[. ]+$/g, '');
  if (!name) {
    try {
      const pathname = decodeURIComponent(new URL(String(sourceUrl || '')).pathname || '');
      name = path.posix.basename(pathname);
    } catch {
      name = '';
    }
  }
  name = name.replace(/[\u0000-\u001f<>:"/\\|?*]/g, '_').trim().replace(/[. ]+$/g, '');
  if (!name || name === '.' || name === '..') name = 'IkunChat-download';
  if (!path.extname(name)) {
    const mime = String(mimeType || '').split(';')[0].trim().toLowerCase();
    const ext = DOWNLOAD_MIME_EXTENSIONS[mime];
    if (ext) name += ext;
  }
  if (name.length > 180) {
    const ext = path.extname(name).slice(0, 16);
    name = name.slice(0, Math.max(1, 180 - ext.length)) + ext;
  }
  return name;
}

function getUniqueDownloadPath(dir, filename) {
  const parsed = path.parse(filename);
  let candidate = path.join(dir, filename);
  let index = 1;
  while (fs.existsSync(candidate)) {
    candidate = path.join(dir, `${parsed.name} (${index})${parsed.ext}`);
    index += 1;
  }
  return candidate;
}

function configureSession(ses) {
  // Downloads triggered inside provider iframes/native panels (e.g. "Download"
  // buttons on AI-generated images) go through the default session. Save them
  // directly into the user's Downloads folder with a unique filename instead of
  // silently dropping them.
  if (ses && !ses.__ikunDownloadHandlerHooked) {
    ses.__ikunDownloadHandlerHooked = true;
    ses.on('will-download', (_event, item) => {
      if (!item) return;
      try {
        const downloadsDir = app.getPath('downloads');
        fs.mkdirSync(downloadsDir, { recursive: true });
        const filename = makeSafeDownloadFilename(
          item.getFilename(),
          item.getMimeType(),
          item.getURL()
        );
        const savePath = getUniqueDownloadPath(downloadsDir, filename);
        item.setSavePath(savePath);
        item.once('done', (_doneEvent, state) => {
          if (state !== 'completed') {
            console.warn('[download] stopped:', state, savePath);
          }
        });
      } catch (err) {
        console.warn('[download] failed to prepare save path:', err && err.message);
      }
    });
  }

  // Google auth cookies often arrive without SameSite=None (defaulting to Lax),
  // which prevents them from being sent inside cross-site provider iframes.
  // Normalize Google cookies to SameSite=None; Secure once set so a session
  // logged in via a top-level login window stays usable inside panels.
  if (!ses.__ikunGoogleSameSiteHooked) {
    ses.__ikunGoogleSameSiteHooked = true;
    const fixingKeys = new Set();
    ses.cookies.on('changed', (_event, cookie, _cause, removed) => {
      if (removed || !cookie || cookie.sameSite === 'no_restriction') return;
      const domain = String(cookie.domain || '');
      if (!/(^|\.)google\.(com|com\.hk|com\.jp)$/.test(domain.toLowerCase())) return;
      const key = `${domain.toLowerCase()}|${cookie.path || '/'}|${cookie.name}`;
      if (fixingKeys.has(key)) return;
      fixingKeys.add(key);
      const details = {
        url: `https://${domain.replace(/^\./, '')}${cookie.path || '/'}`,
        name: cookie.name,
        value: cookie.value == null ? '' : String(cookie.value),
        path: cookie.path || '/',
        secure: true,
        httpOnly: Boolean(cookie.httpOnly),
        sameSite: 'no_restriction'
      };
      if (!cookie.name.startsWith('__Host-') && domain.startsWith('.')) details.domain = domain;
      if (typeof cookie.expirationDate === 'number') details.expirationDate = cookie.expirationDate;
      ses.cookies.set(details)
        .catch(() => {})
        .finally(() => setTimeout(() => fixingKeys.delete(key), 500));
    });
  }

  if (typeof ses.setUserAgent === 'function') {
    try {
      ses.setUserAgent(CHROME_UA, ACCEPT_LANGUAGE);
    } catch {
      // ignore; headers are still normalized below
    }
  }

  ses.webRequest.onBeforeSendHeaders((details, callback) => {
    const requestHeaders = { ...(details.requestHeaders || {}) };
    for (const key of Object.keys(requestHeaders)) {
      const lower = key.toLowerCase();
      if (lower === 'user-agent') {
        requestHeaders[key] = CHROME_UA;
      } else if (lower === 'accept-language') {
        requestHeaders[key] = ACCEPT_LANGUAGE;
      } else if (lower === 'sec-ch-ua') {
        requestHeaders[key] = SEC_CH_UA;
      } else if (lower === 'sec-ch-ua-full-version-list') {
        requestHeaders[key] = SEC_CH_UA_FULL_VERSION_LIST;
      } else if (lower === 'sec-ch-ua-full-version') {
        requestHeaders[key] = `"${CHROME_FULL_VERSION}"`;
      } else if (lower === 'sec-ch-ua-platform') {
        requestHeaders[key] = '"Windows"';
      } else if (lower === 'sec-ch-ua-mobile') {
        requestHeaders[key] = '?0';
      } else if (lower === 'sec-ch-ua-arch') {
        requestHeaders[key] = '"x86"';
      } else if (lower === 'sec-ch-ua-bitness') {
        requestHeaders[key] = '"64"';
      } else if (lower === 'sec-ch-ua-wow64') {
        requestHeaders[key] = '?0';
      }
    }
    callback({ requestHeaders });
  });

  ses.webRequest.onHeadersReceived((details, callback) => {
    const headers = details.responseHeaders || {};
    const out = {};
    for (const [key, value] of Object.entries(headers)) {
      const lower = key.toLowerCase();
      if (lower === 'x-frame-options') continue;
      if (lower === 'set-cookie') {
        const list = Array.isArray(value) ? value : [value];
        out[key] = list.map((cookieStr) => {
          let s = String(cookieStr);
          if (/samesite\s*=\s*(lax|strict)/i.test(s)) {
            s = s.replace(/samesite\s*=\s*(lax|strict)/i, 'SameSite=None');
          }
          if (/samesite\s*=\s*none/i.test(s) && !/;\s*secure\b/i.test(s)) {
            s += '; Secure';
          }
          return s;
        });
        continue;
      }
      if (lower === 'content-security-policy') {
        const cleaned = (Array.isArray(value) ? value : [value])
          .map((csp) =>
            String(csp)
              .split(';')
              .filter((dir) => !/^\s*frame-ancestors\b/i.test(dir))
              .join(';')
          )
          .filter((csp) => csp.trim().length > 0);
        if (cleaned.length) out[key] = cleaned;
        continue;
      }
      if (lower === 'content-security-policy-report-only') continue;
      out[key] = value;
    }
    callback({ responseHeaders: out });
  });

  ses.setPermissionRequestHandler((_wc, _permission, callback) => callback(true));
  ses.setPermissionCheckHandler(() => true);
}

// ---------------------------------------------------------------------------
// App lifecycle
// ---------------------------------------------------------------------------
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });

  app.userAgentFallback = CHROME_UA;

  app.whenReady().then(async () => {
    loadStorage();
    Menu.setApplicationMenu(null);
    registerProtocol();
    await applyQianwenProxyBypass(session.defaultSession);
    configureSession(session.defaultSession);
    webContents.getAllWebContents().forEach(attachInjection);

    app.on('web-contents-created', (_event, contents) => {
      attachInjection(contents);
    });

    setupNativePanelManager({
      attachInjection,
      focusHostUnifiedInput
    });
    try { initChromeLoginSync(); } catch (e) { console.error('initChromeLoginSync failed', e); }

    ipcMain.handle('app:get-version', () => app.getVersion());
    ipcMain.handle('app:open-options', () => {
      const existing = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().includes('/options/options.html')
      );
      if (existing) {
        existing.focus();
        return null;
      }
      createAppWindow({ url: `${EXT_ORIGIN}/options/options.html`, width: 1100, height: 800 });
      return null;
    });
    ipcMain.handle('app:open-chrome-sync-settings', () => {
      const existing = BrowserWindow.getAllWindows().find((w) =>
        w.webContents.getURL().includes('/options/options.html')
      );
      if (existing) {
        if (existing.isMinimized()) existing.restore();
        existing.show();
        existing.focus();
        existing.webContents.send('ikun-open-chrome-sync-section');
        return null;
      }
      const win = createAppWindow({ url: `${EXT_ORIGIN}/options/options.html#chrome-login-sync`, width: 1100, height: 800 });
      if (win) {
        win.webContents.once('did-finish-load', () => {
          setTimeout(() => {
            if (!win.isDestroyed()) win.webContents.send('ikun-open-chrome-sync-section');
          }, 400);
        });
      }
      return null;
    });

    mainWindow = createAppWindow({ url: START_URL, width: 1440, height: 900 });
    attachFocusInputShortcut(mainWindow);
    mainWindow.on('closed', () => {
      mainWindow = null;
    });
    if (getMinimizeToTraySetting()) ensureTray();

    if (process.env.PANELIZE_SMOKE) {
      const outFile = process.env.PANELIZE_SMOKE;
      const delay = Number(process.env.PANELIZE_SMOKE_DELAY || 15000);
      if (process.env.PANELIZE_SMOKE_FILL) {
        setTimeout(async () => {
          try {
            const r = await mainWindow.webContents.executeJavaScript(
              `(() => {
                const ta = document.getElementById('unified-input');
                if (!ta) return 'no-ta';
                ta.value = '你好，请简单介绍一下你自己';
                ta.dispatchEvent(new Event('input', { bubbles: true }));
                const btn = document.getElementById('fill-input-btn');
                if (btn) btn.click();
                return 'filled';
              })()`
            );
            console.log('[smoke] fill action:', r);
          } catch (err) {
            console.error('[smoke] fill failed', err);
          }
        }, Math.max(5000, delay - 8000));
      }
      if (process.env.PANELIZE_SMOKE_CLICK) {
        setTimeout(async () => {
          try {
            const sel = JSON.stringify(process.env.PANELIZE_SMOKE_CLICK);
            const r = await mainWindow.webContents.executeJavaScript(
              `(() => { const el = document.querySelector(${sel}); if (!el) return 'missing'; el.click(); return 'clicked'; })()`
            );
            console.log('[smoke] click action:', process.env.PANELIZE_SMOKE_CLICK, r);
          } catch (err) {
            console.error('[smoke] click failed', err);
          }
        }, Math.max(5000, delay - 11000));
      }
      setTimeout(async () => {
        try {
          const img = await mainWindow.webContents.capturePage();
          fs.writeFileSync(outFile, img.toPNG());
          const frames = mainWindow.webContents.mainFrame.framesInSubtree.map((f) => f.url);
          fs.writeFileSync(outFile + '.frames.json', JSON.stringify(frames, null, 2), 'utf8');
          console.log('[smoke] screenshot saved', outFile, 'frames:', frames.length);
          console.log(
            '[smoke] windows:',
            BrowserWindow.getAllWindows().map((w) => w.webContents.getURL()).join(' | ')
          );
          for (const extra of BrowserWindow.getAllWindows()) {
            if (extra === mainWindow) continue;
            try {
              const shot = await extra.webContents.capturePage();
              fs.writeFileSync(outFile + '.extra-' + (BrowserWindow.getAllWindows().indexOf(extra)) + '.png', shot.toPNG());
            } catch {
              // ignore
            }
          }
        } catch (err) {
          console.error('[smoke] capture failed', err);
        }
        forceExit();
      }, delay);
    }
  });

  app.on('before-quit', () => {
    isQuitting = true;
  });

  app.on('will-quit', () => {
    destroyTray();
  });

  app.on('window-all-closed', () => {
    forceExit();
  });
}