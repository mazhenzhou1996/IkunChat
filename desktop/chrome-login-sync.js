// Chrome Login Sync bridge for IkunChat desktop.
// Runs a loopback-only HTTP + SSE server. A companion Chrome extension (loaded
// in Chrome by the user) reads live cookies via chrome.cookies (which decrypts
// v20 App-Bound cookies natively) plus localStorage from open provider tabs and
// pushes them here. IkunChat writes them into session.defaultSession with
// SameSite=None; Secure so they work inside cross-site provider iframes.

const { app, session, BrowserWindow, shell, ipcMain } = require('electron');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const PORTS = [19537, 19538, 19539, 19540];
const MAX_BODY_BYTES = 24 * 1024 * 1024;

const COOKIE_QUERIES = [
  { domain: 'google.com' },
  { domain: 'google.com.hk' },
  { domain: 'google.com.jp' },
  { domain: 'chatgpt.com' },
  { domain: 'openai.com' },
  { domain: 'claude.ai' },
  { domain: 'anthropic.com' },
  { domain: 'deepseek.com' },
  { domain: 'kimi.com' },
  { domain: 'moonshot.cn' },
  { domain: 'doubao.com' },
  { url: 'https://www.doubao.com/' },
  { domain: 'qianwen.com' },
  { domain: 'tongyi.com' },
  { url: 'https://www.qianwen.com/' },
  { domain: 'chatglm.cn' },
  { domain: 'bigmodel.cn' },
  { url: 'https://yuanbao.tencent.com/' },
  { domain: 'yuanbao.tencent.com' },
  { domain: 'xiaohongshu.com' },
  { domain: 'longcat.chat' },
  { domain: 'lingguang.com' },
  { domain: 'grok.com' },
  { domain: 'x.ai' },
  { domain: 'perplexity.ai' },
  { domain: 'copilot.com' },
  { domain: 'microsoft.com' },
  { domain: 'live.com' },
  { domain: 'microsoftonline.com' },
  { domain: 'msftauth.net' }
];

const STORAGE_ORIGINS = [
  'https://chat.deepseek.com',
  'https://www.kimi.com',
  'https://kimi.com',
  'https://chatglm.cn',
  'https://chatgpt.com',
  'https://www.doubao.com',
  'https://www.qianwen.com',
  'https://www.lingguang.com',
  'https://longcat.chat',
  'https://gemini.google.com'
];

const PLUGIN_FILES = ['manifest.json', 'background.js', 'popup.html', 'popup.js', 'icon-16.png', 'icon-48.png', 'icon-128.png'];

const state = {
  server: null,
  port: null,
  clients: new Set(),
  wantSync: false,
  pluginLastSeenAt: 0,
  lastSyncAt: 0,
  lastCookieCount: 0,
  lastSummary: '',
  lastApplyDetail: null,
  lastStorageReport: null,
  pluginVersions: new Set(),
  autoImportChild: null,
  autoImportStatus: 'idle',
  pluginDir: '',
  heartbeatTimer: null,
  applying: false,
  promptOnUnloggedSync: false,
  postSyncCheckTimer: null,
  loginDialogWin: null,
  loginDialogMode: 'unlogged',
  dialogItems: [],
  selectedLoginProviderId: '',
  pendingBrowserLogin: null
};

function ensurePluginDeployed() {
  const sourceDirs = [
    path.join(__dirname, 'chrome-login-sync-extension'),
    path.join(__dirname, '..', '..', 'chrome-login-sync-extension')
  ];
  const sourceDir = sourceDirs.find((dir) => fs.existsSync(path.join(dir, 'manifest.json')));
  const targetCandidates = [
    path.join(path.dirname(process.execPath), '同步插件'),
    path.join(app.getPath('userData'), '同步插件')
  ];

  for (const targetDir of targetCandidates) {
    try {
      fs.mkdirSync(targetDir, { recursive: true });
      if (sourceDir) {
        for (const name of PLUGIN_FILES) {
          const src = path.join(sourceDir, name);
          if (!fs.existsSync(src)) continue;
          const data = fs.readFileSync(src);
          const dest = path.join(targetDir, name);
          const needWrite = !fs.existsSync(dest) || !fs.readFileSync(dest).equals(data);
          if (needWrite) fs.writeFileSync(dest, data);
        }
      }
      // Remove the old mixed-name folder once the standalone 同步插件 folder is ready.
      const legacyDir = path.join(path.dirname(process.execPath), 'chrome-login-sync-extension');
      if (path.resolve(legacyDir) !== path.resolve(targetDir) && fs.existsSync(legacyDir)) {
        try {
          const legacyManifest = fs.readFileSync(path.join(legacyDir, 'manifest.json'), 'utf8');
          if (legacyManifest.includes('IkunChat')) fs.rmSync(legacyDir, { recursive: true, force: true });
        } catch (_) {}
      }
      state.pluginDir = targetDir;
      return targetDir;
    } catch (_) {
      // try next candidate
    }
  }
  return '';
}

function findChromeExecutable() {
  const candidates = [
    process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    process.env['PROGRAMFILES(X86)'] && path.join(process.env['PROGRAMFILES(X86)'], 'Google', 'Chrome', 'Application', 'chrome.exe'),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe')
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || '';
}

function getStatusPayload() {
  return {
    ok: true,
    app: 'IkunChat',
    port: state.port,
    pluginDir: state.pluginDir,
    wantSync: state.wantSync,
    clientsConnected: state.clients.size,
    pluginConnected: state.clients.size > 0 || (Date.now() - state.pluginLastSeenAt < 45000),
    pluginLastSeenAt: state.pluginLastSeenAt,
    autoImporting: state.autoImportStatus === 'running',
    autoImportStatus: state.autoImportStatus,
    lastSyncAt: state.lastSyncAt,
    lastCookieCount: state.lastCookieCount,
    lastSummary: state.lastSummary,
    lastStorageReport: state.lastStorageReport,
    pluginVersions: Array.from(state.pluginVersions)
  };
}

function broadcastStatus() {
  const payload = getStatusPayload();
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) win.webContents.send('ikun-chrome-sync-status', payload);
  }
}

function sendSseSyncEvent() {
  for (const res of state.clients) {
    try {
      res.write(`event: sync\ndata: ${JSON.stringify({ type: 'sync', ts: Date.now() })}\n\n`);
    } catch (_) {
      state.clients.delete(res);
    }
  }
}

function isOriginAllowed(req) {
  const origin = String(req.headers.origin || '');
  // Browser web pages always attach an Origin header on cross-origin requests;
  // only Chrome extensions (or local CLI tools without Origin) may push/sync.
  return origin === '' || origin.startsWith('chrome-extension://');
}

function setCors(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
}

function sendJson(req, res, statusCode, payload) {
  setCors(req, res);
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

function normalizeCookieDetails(c) {
  const domain = String(c.domain || '').trim();
  const pathValue = c.path || '/';
  if (!domain) return null;
  if (c.expirationDate && Number(c.expirationDate) < Date.now() / 1000) return null;
  const bareDomain = domain.replace(/^\./, '');
  const details = {
    url: `https://${bareDomain}${pathValue.startsWith('/') ? pathValue : '/' + pathValue}`,
    name: String(c.name || ''),
    value: c.value == null ? '' : String(c.value),
    path: pathValue,
    secure: true,
    httpOnly: Boolean(c.httpOnly),
    sameSite: 'no_restriction'
  };
  if (!details.name) return null;
  if (domain.startsWith('.') && !details.name.startsWith('__Host-')) {
    details.domain = domain;
  }
  if (typeof c.expirationDate === 'number' && c.expirationDate > Date.now() / 1000 + 10) {
    details.expirationDate = Math.floor(c.expirationDate);
  }
  return details;
}

async function writeLocalStorageIntoFrame(frame, items) {
  const script = `(() => {
    try {
      const items = ${JSON.stringify(items)};
      for (const pair of items) {
        try { localStorage.setItem(String(pair[0]), String(pair[1])); } catch (_) {}
      }
      return items.length;
    } catch (e) { return 0; }
  })()`;
  await frame.executeJavaScript(script, true);
}

async function writeLocalStorageInHiddenWindow(origin, items) {
  const ses = session.defaultSession;
  const win = new BrowserWindow({
    show: false,
    width: 1024,
    height: 768,
    webPreferences: {
      session: ses,
      nodeIntegration: false,
      contextIsolation: true,
      backgroundThrottling: false
    }
  });
  try {
    const loadPromise = win.loadURL(origin + '/');
    await Promise.race([
      loadPromise,
      new Promise((_, rej) => setTimeout(() => rej(new Error('load_timeout')), 20000))
    ]);
    if (win.isDestroyed()) return false;
    await writeLocalStorageIntoFrame(win.webContents.mainFrame, items);
    return true;
  } catch (_) {
    return false;
  } finally {
    if (!win.isDestroyed()) win.destroy();
  }
}

async function writeLocalStorageBundles(bundles) {
  if (!Array.isArray(bundles) || !bundles.length) return { appliedCount: 0, applied: [] };
  let appliedCount = 0;
  const applied = [];
  const wins = BrowserWindow.getAllWindows().filter((w) => !w.isDestroyed());
  for (const bundle of bundles) {
    const origin = String(bundle?.origin || '').replace(/\/$/, '');
    const items = Array.isArray(bundle?.items) ? bundle.items.filter((pair) => Array.isArray(pair) && pair.length === 2) : [];
    if (!origin || !items.length) continue;
    let touchedFrames = 0;
    for (const win of wins) {
      try {
        const rootFrame = win.webContents.mainFrame;
        const frames = rootFrame ? (rootFrame.framesInSubtree || [rootFrame]) : [];
        for (const frame of frames) {
          try {
            const u = new URL(frame.url);
            if (u.origin === origin) {
              await writeLocalStorageIntoFrame(frame, items);
              touchedFrames++;
            }
          } catch (_) {
            // frame navigated away
          }
        }
      } catch (_) {
        // window gone
      }
    }
    let ok = touchedFrames > 0;
    if (!ok) {
      ok = await writeLocalStorageInHiddenWindow(origin, items);
    } else {
      // Navigate frames stuck on login pages back to site root so SPA picks up new tokens
      for (const win of wins) {
        try {
          const rootFrame = win.webContents.mainFrame;
          const frames = rootFrame ? (rootFrame.framesInSubtree || [rootFrame]) : [];
          for (const frame of frames) {
            try {
              const u = new URL(frame.url);
              if (u.origin === origin && /sign[_-]?in|login|oauth|connect/i.test(u.pathname)) {
                frame.executeJavaScript(`location.replace(${JSON.stringify(origin + '/')})`, true).catch(() => {});
              }
            } catch (_) {}
          }
        } catch (_) {}
      }
    }
    if (ok) {
      appliedCount++;
      applied.push({ origin, count: items.length, via: touchedFrames > 0 ? 'panel-frame' : 'hidden-window', frames: touchedFrames });
    }
  }
  return { appliedCount, applied };
}

async function applyLoginBundle(body) {
  const rawCookies = Array.isArray(body.cookies) ? body.cookies : [];
  const dedup = new Map();
  for (const c of rawCookies) {
    const details = normalizeCookieDetails(c || {});
    if (!details) continue;
    const key = `${(details.domain || '').toLowerCase()}|${details.path}|${details.name}`;
    dedup.set(key, details);
  }

  const allDetails = Array.from(dedup.values());
  let cookieOk = 0;
  let cookieFail = 0;
  const batchSize = 24;
  for (let i = 0; i < allDetails.length; i += batchSize) {
    const slice = allDetails.slice(i, i + batchSize);
    const results = await Promise.allSettled(slice.map((d) => session.defaultSession.cookies.set(d)));
    for (let r = 0; r < results.length; r++) {
      if (results[r].status === 'fulfilled') {
        cookieOk++;
      } else {
        // Fallback retry without cross-site SameSite override (in case value/domain rejected)
        const d = slice[r];
        const fallback = { ...d, sameSite: 'lax' };
        try {
          await session.defaultSession.cookies.set(fallback);
          cookieOk++;
        } catch (_) {
          cookieFail++;
        }
      }
    }
  }

  await normalizeGoogleCookiesSameSiteNone();
  const storageResult = await writeLocalStorageBundles(body.localStorage);
  const storageOrigins = storageResult.appliedCount;

  state.lastSyncAt = Date.now();
  state.lastCookieCount = cookieOk;
  state.wantSync = false;
  if (body.pluginVersion || body.extensionVersion) {
    state.pluginVersions.clear();
    state.pluginVersions.add(String(body.pluginVersion || body.extensionVersion));
  }
  state.lastStorageReport = { received: body.storageReport || null, applied: storageResult.applied };
  state.lastApplyDetail = { cookieOk, cookieFail, storageOrigins, storageApplied: storageResult.applied };
  state.lastSummary = `已同步 ${cookieOk} 条 Cookie、${storageOrigins} 个站点的网页令牌`;
  broadcastStatus();

  const domains = Array.from(new Set(rawCookies.map((c) => String(c?.domain || '').replace(/^\./, '').toLowerCase()).filter(Boolean)));
  for (const win of BrowserWindow.getAllWindows()) {
    if (!win.isDestroyed()) {
      win.webContents.send('ikun-chrome-login-synced', { domains, summary: state.lastSummary });
    }
  }
  if (state.promptOnUnloggedSync) {
    state.promptOnUnloggedSync = false;
    schedulePostSyncLoginCheck();
  }
  return state.lastApplyDetail;
}

function handleHttpRequest(req, res) {
  setCors(req, res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  let parsedUrl;
  try {
    parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
  } catch (_) {
    sendJson(req, res, 400, { ok: false, error: 'bad_url' });
    return;
  }
  const pathname = parsedUrl.pathname;

  if (pathname === '/status' && req.method === 'GET') {
    state.pluginLastSeenAt = Date.now();
    sendJson(req, res, 200, getStatusPayload());
    return;
  }

  if (pathname === '/domains' && req.method === 'GET') {
    state.pluginLastSeenAt = Date.now();
    sendJson(req, res, 200, { ok: true, queries: COOKIE_QUERIES, storageOrigins: STORAGE_ORIGINS });
    return;
  }

  if (pathname === '/events' && req.method === 'GET') {
    if (!isOriginAllowed(req)) {
      sendJson(req, res, 403, { ok: false, error: 'forbidden_origin' });
      return;
    }
    state.pluginLastSeenAt = Date.now();
    const verMatch = String(req.url || '').match(/[?&]v=([^&]+)/);
    if (verMatch) state.pluginVersions.add(decodeURIComponent(verMatch[1]));
    setCors(req, res);
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive'
    });
    res.write(`: connected\n\n`);
    state.clients.add(res);
    broadcastStatus();
    req.on('close', () => {
      state.clients.delete(res);
    });
    return;
  }

  if (pathname === '/sync' && req.method === 'POST') {
    if (!isOriginAllowed(req)) {
      sendJson(req, res, 403, { ok: false, error: 'forbidden_origin' });
      return;
    }
    state.pluginLastSeenAt = Date.now();
    if (state.applying) {
      sendJson(req, res, 202, { ok: true, busy: true });
      return;
    }
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', async () => {
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
        state.applying = true;
        const detail = await applyLoginBundle(body);
        sendJson(req, res, 200, { ok: true, ...detail, summary: state.lastSummary });
      } catch (err) {
        sendJson(req, res, 400, { ok: false, error: String(err && err.message ? err.message : err) });
      } finally {
        state.applying = false;
      }
    });
    return;
  }

  sendJson(req, res, 404, { ok: false, error: 'not_found' });
}

function startServer() {
  ensurePluginDeployed();
  const tryPort = (index) => {
    if (index >= PORTS.length) return;
    const server = http.createServer(handleHttpRequest);
    server.on('error', () => {
      try { server.close(); } catch (_) {}
      tryPort(index + 1);
    });
    server.listen(PORTS[index], '127.0.0.1', () => {
      state.server = server;
      state.port = PORTS[index];
      state.heartbeatTimer = setInterval(() => {
        for (const res of state.clients) {
          try { res.write(`: ping ${Date.now()}\n\n`); } catch (_) { state.clients.delete(res); }
        }
      }, 20000);
      if (typeof state.heartbeatTimer.unref === 'function') state.heartbeatTimer.unref();
      console.log(`[chrome-login-sync] listening on 127.0.0.1:${state.port}, plugin dir: ${state.pluginDir}`);
    });
  };
  tryPort(0);
}

function requestSyncFromIkunChat(opts = {}) {
  if (opts && opts.promptOnUnlogged) state.promptOnUnloggedSync = true;
  state.wantSync = true;
  sendSseSyncEvent();
  broadcastStatus();
  return { ok: true, clientsConnected: state.clients.size, wantSync: state.wantSync };
}

async function normalizeGoogleCookiesSameSiteNone() {
  const ses = session.defaultSession;
  if (!ses) return;
  const map = new Map();
  for (const q of [{ domain: 'google.com' }, { domain: 'gemini.google.com' }, { domain: 'accounts.google.com' }]) {
    try {
      const list = await ses.cookies.get(q);
      for (const c of list || []) map.set(`${c.domain}|${c.path || '/'}|${c.name}`, c);
    } catch (_) {}
  }
  const tasks = [];
  for (const c of map.values()) {
    if (c.sameSite === 'no_restriction') continue;
    const bare = String(c.domain || '').toLowerCase();
    if (!bare.includes('google.')) continue;
    const cleanDomain = bare.replace(/^\./, '');
    const details = {
      url: `https://${cleanDomain}${c.path || '/'}`,
      name: c.name,
      value: c.value,
      path: c.path || '/',
      secure: true,
      httpOnly: Boolean(c.httpOnly),
      sameSite: 'no_restriction'
    };
    if (bare.startsWith('.') && !String(c.name).startsWith('__Host-')) details.domain = bare;
    if (c.expirationDate && c.expirationDate > Date.now() / 1000 + 10) details.expirationDate = c.expirationDate;
    tasks.push(ses.cookies.set(details).catch(() => {}));
  }
  if (tasks.length) await Promise.all(tasks);
}

function buildLoginDialogHtml() {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>登录提示</title><style>
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #ffffff; font-family: "Microsoft YaHei", system-ui, sans-serif; color: #111827; user-select: none; overflow: hidden; }
  .wrap { padding: 20px 24px 22px; }
  h2 { margin: 0 0 9px; font-size: 17px; font-weight: 600; color: #111827; }
  p.desc { margin: 0 0 14px; font-size: 13px; line-height: 1.6; color: #4b5563; }
  #list { display: flex; flex-direction: column; gap: 8px; max-height: 260px; overflow-y: auto; margin-bottom: 18px; }
  .item { display: flex; align-items: center; justify-content: space-between; padding: 9px 13px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 14px; cursor: pointer; color: #374151; }
  .item.sel { border-color: #2563eb; background: #eff6ff; color: #1d4ed8; font-weight: 500; }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: #d1d5db; }
  .item.sel .dot { background: #2563eb; }
  .bar { display: flex; justify-content: flex-end; gap: 10px; }
  button { border-radius: 8px; padding: 8px 20px; font-size: 14px; cursor: pointer; font-family: inherit; }
  #secondary { border: 1px solid #d1d5db; background: #ffffff; color: #374151; }
  #secondary:hover { background: #f9fafb; }
  #primary { border: none; background: #2563eb; color: #ffffff; font-weight: 500; }
  #primary:hover { background: #1d4ed8; }
  </style></head><body><div class="wrap">
    <h2 id="title"></h2>
    <p class="desc" id="desc"></p>
    <div id="list"></div>
    <div class="bar"><button id="secondary" type="button"></button><button id="primary" type="button"></button></div>
  </div>
  <script>
    let mode = 'unlogged', items = [], selId = '';
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    function renderList() {
      const listEl = document.getElementById('list');
      listEl.innerHTML = items.map((it) => '<div class="item' + (it.providerId === selId ? ' sel' : '') + '" data-id="' + esc(it.providerId) + '"><span>' + esc(it.label) + '</span><span class="dot"></span></div>').join('');
      listEl.querySelectorAll('.item').forEach((el) => {
        el.addEventListener('click', () => { selId = el.getAttribute('data-id'); renderList(); });
      });
    }
    window.ikunSyncDialog.onRender((data) => {
      mode = data.mode || 'unlogged';
      items = Array.isArray(data.items) ? data.items : [];
      selId = (data.selectedId && items.some((i) => i.providerId === data.selectedId)) ? data.selectedId : (items[0] && items[0].providerId) || '';
      document.getElementById('title').textContent = mode === 'resync' ? '是否已完成浏览器登录？' : '需要先在浏览器中登录';
      const names = items.map((i) => i.label).join('、');
      document.getElementById('desc').textContent = mode === 'resync'
        ? ('如已在 Chrome 中完成登录，请点击下方「立即同步」更新到桌面端。')
        : ('同步后仍检测到未登录：' + names + '。请先在 Chrome 浏览器中登录：');
      document.getElementById('primary').textContent = mode === 'resync' ? '立即同步' : '点击登录';
      document.getElementById('secondary').textContent = mode === 'resync' ? '暂不' : '稍后';
      document.getElementById('list').style.display = mode === 'resync' ? 'none' : 'flex';
      renderList();
    });
    document.getElementById('primary').addEventListener('click', () => {
      window.ikunSyncDialog.send(mode === 'resync' ? 'resync' : 'login', { providerId: selId });
    });
    document.getElementById('secondary').addEventListener('click', () => {
      window.ikunSyncDialog.send('close', {});
    });
  </script></body></html>`;
}

function ensureLoginDialogWindow() {
  if (state.loginDialogWin && !state.loginDialogWin.isDestroyed()) return state.loginDialogWin;
  const win = new BrowserWindow({
    width: 450,
    height: 340,
    resizable: false,
    minimizable: false,
    maximizable: false,
    autoHideMenuBar: true,
    alwaysOnTop: true,
    show: false,
    title: '登录提示',
    backgroundColor: '#ffffff',
    webPreferences: {
      preload: path.join(__dirname, 'sync-login-dialog-preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });
  win.__isSyncLoginDialog = true;
  win.on('closed', () => {
    if (state.loginDialogWin === win) state.loginDialogWin = null;
  });
  win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(buildLoginDialogHtml()));
  state.loginDialogWin = win;
  return win;
}

function showSyncLoginDialog(mode, items) {
  if (!items || !items.length) return;
  state.loginDialogMode = mode;
  state.dialogItems = items;
  state.selectedLoginProviderId = items[0].providerId;
  const win = ensureLoginDialogWindow();
  const listHeight = mode === 'resync' ? 0 : Math.min(260, items.length * 44 + Math.max(0, items.length - 1) * 8 + 18);
  const height = mode === 'resync' ? 220 : Math.max(240, 175 + listHeight);
  win.setSize(450, height);
  win.center();
  const payload = { mode, items, selectedId: state.selectedLoginProviderId };
  const sendRender = () => {
    if (win.isDestroyed()) return;
    win.webContents.send('sync-login-dialog:render', payload);
    win.show();
    win.focus();
  };
  if (win.webContents.isLoading()) {
    win.webContents.once('did-finish-load', () => setTimeout(sendRender, 60));
  } else {
    sendRender();
  }
}

function closeSyncLoginDialog() {
  if (state.loginDialogWin && !state.loginDialogWin.isDestroyed()) {
    state.loginDialogWin.close();
  }
  state.loginDialogWin = null;
}

async function collectUnloggedPanelProviders() {
  const hostWin = BrowserWindow.getAllWindows().find(
    (w) => !w.isDestroyed() && w.webContents.getURL().includes('multi-panel.html')
  );
  if (!hostWin) return [];
  try {
    const list = await hostWin.webContents.executeJavaScript(
      'window.__ikunGetSyncLoginStatus ? window.__ikunGetSyncLoginStatus() : []',
      true
    );
    if (!Array.isArray(list)) return [];
    return list.filter((it) => it && it.loginRequired && it.url);
  } catch (_) {
    return [];
  }
}

function schedulePostSyncLoginCheck() {
  if (state.postSyncCheckTimer) clearTimeout(state.postSyncCheckTimer);
  state.postSyncCheckTimer = setTimeout(async () => {
    state.postSyncCheckTimer = null;
    try { await normalizeGoogleCookiesSameSiteNone(); } catch (_) {}
    const unlogged = await collectUnloggedPanelProviders();
    try {
      const hostWin = BrowserWindow.getAllWindows().find(
        (w) => !w.isDestroyed() && w.webContents.getURL().includes('multi-panel.html')
      );
      if (hostWin) {
        await hostWin.webContents.executeJavaScript(
          'window.__ikunApplySyncLoginBanners ? window.__ikunApplySyncLoginBanners(' + JSON.stringify(unlogged.map((it) => it.providerId)) + ') : null',
          true
        );
      }
    } catch (_) {}
    if (unlogged.length) {
      showSyncLoginDialog('unlogged', unlogged);
    } else {
      closeSyncLoginDialog();
    }
  }, 9000);
}

function handleSyncDialogAction(_event, { action, payload } = {}) {
  if (action === 'close') {
    closeSyncLoginDialog();
    return;
  }
  if (action === 'login') {
    const pid = payload && payload.providerId;
    const item = state.dialogItems.find((it) => it.providerId === pid) || state.dialogItems[0];
    if (!item) { closeSyncLoginDialog(); return; }
    closeSyncLoginDialog();
    openUrlInChrome(item.url);
    state.pendingBrowserLogin = {
      providerId: item.providerId,
      label: item.label,
      url: item.url,
      openedAt: Date.now()
    };
    return;
  }
  if (action === 'resync') {
    closeSyncLoginDialog();
    state.pendingBrowserLogin = null;
    requestSyncFromIkunChat({ promptOnUnlogged: true });
  }
}

function runAutoImportPlugin(chromeExe, pluginDir) {
  // Fully automatic unpacked extension import into Chrome:
  // 1. Ensure Chrome is open on chrome://extensions (reuse an existing extensions tab if any).
  // 2. Use Windows UI Automation to turn on Developer Mode and invoke "Load unpacked".
  // 3. Fill the native folder picker (#32770) with pluginDir and confirm automatically.
  if (state.autoImportChild && !state.autoImportChild.killed) {
    try { state.autoImportChild.kill(); } catch (_) {}
  }
  const scriptPath = path.join(app.getPath('userData'), 'ikun-auto-import-plugin.ps1');
  const psContent = [
    'param([string]$FolderPath, [string]$ChromeExe)',
    'Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes -ErrorAction Stop',
    '$code = @"',
    'using System;',
    'using System.Runtime.InteropServices;',
    'using System.Text;',
    'public class AutoImp {',
    '  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc cb, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr hWnd, EnumWindowsProc cb, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern bool IsWindow(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern int GetClassName(IntPtr hWnd, StringBuilder s, int n);',
    '  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder s, int n);',
    '  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint pid);',
    '  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern IntPtr SendMessage(IntPtr hWnd, uint msg, IntPtr wParam, string lParam);',
    '  [DllImport("user32.dll")] public static extern IntPtr SendMessage(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern IntPtr GetDlgItem(IntPtr hWnd, int id);',
    '  [DllImport("user32.dll")] public static extern void keybd_event(byte bVk, ushort bScan, uint dwFlags, UIntPtr dwExtraInfo);',
    '  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();',
    '  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);',
    '  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint a, uint b, bool c);',
    '  [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();',
    '  [DllImport("user32.dll")] public static extern bool SetCursorPos(int X, int Y);',
    '  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);',
    '  [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint dx, uint dy, uint d, UIntPtr e);',
    '  public struct POINT { public int X; public int Y; }',
    '  public static string Cls(IntPtr h) { var sb = new StringBuilder(256); GetClassName(h, sb, 256); return sb.ToString(); }',
    '  public static string Txt(IntPtr h) { var sb = new StringBuilder(512); GetWindowText(h, sb, 512); return sb.ToString(); }',
    '  public static bool IsChromeWnd(IntPtr h) { return Cls(h).StartsWith("Chrome_WidgetWin_"); }',
    '  public static void Tap(ushort vk) { keybd_event((byte)vk, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(30); keybd_event((byte)vk, 0, 2, UIntPtr.Zero); }',
    '  public static void CtrlT() { keybd_event(0x11, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(50); keybd_event(0x54, 0x14, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(50); keybd_event(0x54, 0x14, 2, UIntPtr.Zero); keybd_event(0x11, 0, 2, UIntPtr.Zero); }',
    '  public static void TypeAscii(string s) { foreach (char c in s.ToCharArray()) { keybd_event(0, (ushort)c, 0x4, UIntPtr.Zero); System.Threading.Thread.Sleep(8); keybd_event(0, (ushort)c, 0x4 | 0x2, UIntPtr.Zero); System.Threading.Thread.Sleep(8); } }',
    '  public static void ClickAt(int x, int y) { POINT oldp; GetCursorPos(out oldp); SetCursorPos(x, y); System.Threading.Thread.Sleep(80); mouse_event(0x0002, 0, 0, 0, UIntPtr.Zero); System.Threading.Thread.Sleep(60); mouse_event(0x0004, 0, 0, 0, UIntPtr.Zero); SetCursorPos(oldp.X, oldp.Y); }',
    '  public static bool FocusWnd(IntPtr h) {',
    '    ShowWindow(h, 9);',
    '    for (int i = 0; i < 15; i++) {',
    '      IntPtr fg = GetForegroundWindow();',
    '      uint u1; uint fgTid = GetWindowThreadProcessId(fg, out u1);',
    '      uint u2; uint tgTid = GetWindowThreadProcessId(h, out u2);',
    '      uint cur = GetCurrentThreadId();',
    '      AttachThreadInput(cur, fgTid, true); AttachThreadInput(cur, tgTid, true);',
    '      BringWindowToTop(h); SetForegroundWindow(h);',
    '      AttachThreadInput(cur, fgTid, false); AttachThreadInput(cur, tgTid, false);',
    '      System.Threading.Thread.Sleep(150);',
    '      if (GetForegroundWindow() == h) return true;',
    '    }',
    '    return GetForegroundWindow() == h;',
    '  }',
    '}',
    '"@',
    'Add-Type -TypeDefinition $code -ErrorAction Stop',
    'function Get-ChromeWindows {',
    '  $list = New-Object System.Collections.Generic.List[IntPtr]',
    '  foreach ($p in (Get-Process -Name chrome -ErrorAction SilentlyContinue)) {',
    '    if ($p.MainWindowHandle -ne [IntPtr]::Zero -and [AutoImp]::IsChromeWnd($p.MainWindowHandle)) { $list.Add($p.MainWindowHandle) }',
    '  }',
    '  return $list',
    '}',
    'function Find-Aid($root, $aid) {',
    '  if (-not $root) { return $null }',
    '  $cond = New-Object System.Windows.Automation.PropertyCondition([System.Windows.Automation.AutomationElement]::AutomationIdProperty, $aid)',
    '  try { return $root.FindFirst([System.Windows.Automation.TreeScope]::Descendants, $cond) } catch { return $null }',
    '}',
    'function Find-DevModeAny {',
    '  foreach ($h in (Get-ChromeWindows)) {',
    '    try {',
    '      $root = [System.Windows.Automation.AutomationElement]::FromHandle($h)',
    '      $d = Find-Aid $root "devMode"',
    '      if ($d) { return @{ Hwnd = $h; Dev = $d; Root = $root } }',
    '    } catch {}',
    '  }',
    '  return $null',
    '}',
    'try {',
    '  # 1. Ensure Chrome running',
    '  $wins = Get-ChromeWindows',
    '  if ($wins.Count -eq 0) {',
    '    if ($ChromeExe -and (Test-Path $ChromeExe)) { Start-Process -FilePath $ChromeExe | Out-Null }',
    '    for ($i = 0; $i -lt 50; $i++) { Start-Sleep -Milliseconds 300; $wins = Get-ChromeWindows; if ($wins.Count -gt 0) { break } }',
    '  }',
    '  if ($wins.Count -eq 0) { exit 3 }',
    '  # 2. Find extensions page tab or open it',
    '  $hit = $null',
    '  for ($i = 0; $i -lt 4 -and -not $hit; $i++) { $hit = Find-DevModeAny; if (-not $hit) { Start-Sleep -Milliseconds 600 } }',
    '  if (-not $hit) {',
    '    $hwnd = $wins[0]',
    '    if ([AutoImp]::FocusWnd($hwnd)) {',
    '      [AutoImp]::CtrlT(); Start-Sleep -Milliseconds 600',
    '      if ([AutoImp]::GetForegroundWindow() -eq $hwnd) { [AutoImp]::TypeAscii("chrome://extensions"); Start-Sleep -Milliseconds 150; [AutoImp]::Tap(0x0D) }',
    '    }',
    '    for ($i = 0; $i -lt 30 -and -not $hit; $i++) { Start-Sleep -Milliseconds 800; $hit = Find-DevModeAny }',
    '  }',
    '  if (-not $hit) { exit 4 }',
    '  # 3. Ensure Developer Mode is ON',
    '  $dev = $hit.Dev',
    '  try {',
    '    $tp = $dev.GetCurrentPattern([System.Windows.Automation.TogglePattern]::Pattern)',
    '    if ($tp -and $tp.Current.ToggleState -eq 0) { $tp.Toggle(); Start-Sleep -Seconds 1 }',
    '  } catch {}',
    '  # 4. Click Load unpacked via UIA Invoke (fallback to coordinate click if no dialog)',
    '  $root = [System.Windows.Automation.AutomationElement]::FromHandle($hit.Hwnd)',
    '  $lu = $null',
    '  for ($i = 0; $i -lt 12 -and -not $lu; $i++) { $lu = Find-Aid $root "loadUnpacked"; if (-not $lu) { Start-Sleep -Milliseconds 500 } }',
    '  if (-not $lu) { exit 5 }',
    '  try { $lu.GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke() } catch {}',
    '  $dlgStart = Get-Date',
    '  $fallbackClicked = $false',
    '  while (((Get-Date) - $dlgStart).TotalSeconds -lt 30) {',
    '    $found = New-Object System.Collections.Generic.List[IntPtr]',
    '    $cb = { param($h, $l) if ([AutoImp]::IsWindowVisible($h) -and [AutoImp]::Cls($h) -eq "#32770") { $pu = [uint32]0; [void][AutoImp]::GetWindowThreadProcessId($h, [ref]$pu); try { $pr = Get-Process -Id $pu -ErrorAction Stop; if ($pr.ProcessName -eq "chrome") { $found.Add($h) } } catch {} }; return $true }',
    '    [void][AutoImp]::EnumWindows([AutoImp+EnumWindowsProc]$cb, [IntPtr]::Zero)',
    '    foreach ($dlg in $found) {',
    '      $t = [AutoImp]::Txt($dlg)',
    '      if ($t -notmatch "选择|浏览|文件夹|目录|扩展|Select|Browse|Folder|Directory") { continue }',
    '      $edits = New-Object System.Collections.Generic.List[IntPtr]',
    '      $ecb = { param($e, $l) if ([AutoImp]::Cls($e) -eq "Edit") { $edits.Add($e) }; return $true }',
    '      [void][AutoImp]::EnumChildWindows($dlg, [AutoImp+EnumWindowsProc]$ecb, [IntPtr]::Zero)',
    '      if ($edits.Count -eq 0) { continue }',
    '      [void][AutoImp]::EnumChildWindows($dlg, { param($c, $l) $cs = [AutoImp]::Cls($c); if ($cs -eq "ComboBox" -or $cs -eq "ComboBoxEx32") { [void][AutoImp]::SendMessage($c, 0x000C, [IntPtr]::Zero, $FolderPath) }; return $true }, [IntPtr]::Zero)',
    '      foreach ($e in $edits) { [void][AutoImp]::SendMessage($e, 0x000C, [IntPtr]::Zero, $FolderPath) }',
    '      Start-Sleep -Milliseconds 250',
    '      $okBtn = [AutoImp]::GetDlgItem($dlg, 1)',
    '      if ($okBtn -ne [IntPtr]::Zero) { [void][AutoImp]::SendMessage($okBtn, 0x00F5, [IntPtr]::Zero, [IntPtr]::Zero); [void][AutoImp]::SendMessage($dlg, 0x0111, [IntPtr]1, $okBtn) } else { [void][AutoImp]::SendMessage($dlg, 0x0111, [IntPtr]1, [IntPtr]::Zero) }',
    '      for ($w = 0; $w -lt 10; $w++) { Start-Sleep -Milliseconds 250; if (-not [AutoImp]::IsWindow($dlg) -or -not [AutoImp]::IsWindowVisible($dlg)) { exit 0 } }',
    '      if ([AutoImp]::IsWindow($dlg)) { foreach ($e in $edits) { [void][AutoImp]::SendMessage($e, 0x000C, [IntPtr]::Zero, $FolderPath) }; if ($okBtn -ne [IntPtr]::Zero) { [void][AutoImp]::SendMessage($okBtn, 0x00F5, [IntPtr]::Zero, [IntPtr]::Zero) } }',
    '    }',
    '    if (-not $fallbackClicked -and ((Get-Date) - $dlgStart).TotalSeconds -gt 6) {',
    '      $fallbackClicked = $true',
    '      try {',
    '        $lu2 = Find-Aid $root "loadUnpacked"',
    '        if ($lu2 -and [AutoImp]::FocusWnd($hit.Hwnd)) { $r = $lu2.Current.BoundingRectangle; [AutoImp]::ClickAt([int]($r.X + $r.Width/2), [int]($r.Y + $r.Height/2)) }',
    '      } catch {}',
    '    }',
    '    Start-Sleep -Milliseconds 300',
    '  }',
    '  exit 6',
    '} catch {',
    '  exit 9',
    '}'
  ].join('\n');
  try {
    fs.writeFileSync(scriptPath, '\ufeff' + psContent, 'utf8');
    state.autoImportStatus = 'running';
    const child = spawn('powershell.exe', [
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
      '-File', scriptPath, '-FolderPath', pluginDir, '-ChromeExe', chromeExe
    ], { windowsHide: true, stdio: 'ignore' });
    state.autoImportChild = child;
    child.on('exit', (code) => {
      if (state.autoImportChild === child) {
        state.autoImportChild = null;
        state.autoImportStatus = code === 0 ? 'done' : 'error';
        broadcastStatus();
      }
    });
    child.on('error', () => {
      if (state.autoImportChild === child) {
        state.autoImportChild = null;
        state.autoImportStatus = 'error';
        broadcastStatus();
      }
    });
    child.unref();
    broadcastStatus();
  } catch (_) {
    state.autoImportStatus = 'error';
  }
}

function bringChromeWindowToFront() {
  const ps = [
    'Add-Type -TypeDefinition @"',
    'using System;',
    'using System.Text;',
    'using System.Runtime.InteropServices;',
    'public class IkunFocusChrome {',
    '  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumWindowsProc enumProc, IntPtr lParam);',
    '  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern int GetWindowText(IntPtr hWnd, StringBuilder text, int count);',
    '  [DllImport("user32.dll")] public static extern int GetClassName(IntPtr hWnd, StringBuilder cls, int n);',
    '  [DllImport("user32.dll")] public static extern IntPtr GetForegroundWindow();',
    '  [DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr hWnd, IntPtr lpdwProcessId);',
    '  [DllImport("user32.dll")] public static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);',
    '  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern bool BringWindowToTop(IntPtr hWnd);',
    '  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);',
    '  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hWnd);',
    '  [DllImport("kernel32.dll")] public static extern uint GetCurrentThreadId();',
    '}',
    '"@',
    '$hwnd = [IntPtr]::Zero',
    '$deadline = (Get-Date).AddSeconds(10)',
    'while ((Get-Date) -lt $deadline) {',
    '  $script:foundH = [IntPtr]::Zero',
    '  $cb = { param($h, $l) if ([IkunFocusChrome]::IsWindowVisible($h)) { $cls = New-Object System.Text.StringBuilder 256; [void][IkunFocusChrome]::GetClassName($h, $cls, 256); if ($cls.ToString() -eq "Chrome_WidgetWin_1") { $t = New-Object System.Text.StringBuilder 256; [void][IkunFocusChrome]::GetWindowText($h, $t, 256); if ($t.Length -gt 0) { $script:foundH = $h; return $false } } }; return $true }',
    '  [void][IkunFocusChrome]::EnumWindows($cb, [IntPtr]::Zero)',
    '  if ($script:foundH -ne [IntPtr]::Zero) { $hwnd = $script:foundH; break }',
    '  Start-Sleep -Milliseconds 400',
    '}',
    'if ($hwnd -eq [IntPtr]::Zero) { exit 0 }',
    'if ([IkunFocusChrome]::IsIconic($hwnd)) { [void][IkunFocusChrome]::ShowWindow($hwnd, 9) } else { [void][IkunFocusChrome]::ShowWindow($hwnd, 5) }',
    '$fg = [IkunFocusChrome]::GetForegroundWindow()',
    '$fgThread = [IkunFocusChrome]::GetWindowThreadProcessId($fg, [IntPtr]::Zero)',
    '$tThread = [IkunFocusChrome]::GetWindowThreadProcessId($hwnd, [IntPtr]::Zero)',
    '$cur = [IkunFocusChrome]::GetCurrentThreadId()',
    '[void][IkunFocusChrome]::AttachThreadInput($cur, $fgThread, $true)',
    '[void][IkunFocusChrome]::AttachThreadInput($cur, $tThread, $true)',
    '[void][IkunFocusChrome]::BringWindowToTop($hwnd)',
    '[void][IkunFocusChrome]::SetForegroundWindow($hwnd)',
    '[void][IkunFocusChrome]::AttachThreadInput($cur, $fgThread, $false)',
    '[void][IkunFocusChrome]::AttachThreadInput($cur, $tThread, $false)'
  ].join('\n');
  try {
    const child = spawn('powershell.exe', [
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden',
      '-Command', ps
    ], { windowsHide: true, stdio: 'ignore' });
    child.on('error', () => {});
    child.unref();
  } catch (_) {}
}

function openUrlInChrome(url) {
  if (typeof url !== 'string' || !/^https?:/i.test(url)) {
    return { ok: false, error: 'invalid_url' };
  }
  const exe = findChromeExecutable();
  if (exe) {
    try {
      const child = spawn(exe, ['--new-tab', url], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true
      });
      child.on('error', () => {});
      child.unref();
      setTimeout(bringChromeWindowToFront, 1200);
      return { ok: true, via: 'chrome' };
    } catch (_) {
      // fall back to system default browser below
    }
  }
  shell.openExternal(url);
  return { ok: true, via: 'default-browser' };
}

function openProviderLoginInChrome(payload) {
  const url = payload && typeof payload.url === 'string' ? payload.url.trim() : '';
  if (!/^https?:/i.test(url)) return { ok: false, error: 'invalid_url' };
  try { closeSyncLoginDialog(); } catch (_) {}
  const result = openUrlInChrome(url);
  state.pendingBrowserLogin = {
    providerId: payload.providerId || '',
    label: payload.label || '',
    url,
    openedAt: Date.now()
  };
  return result;
}

function initChromeLoginSync() {
  if (state.server) return;
  startServer();

  ipcMain.handle('chrome-sync:get-status', () => getStatusPayload());
  ipcMain.handle('chrome-sync:request', (_event, opts) => requestSyncFromIkunChat(opts || {}));
  ipcMain.handle('chrome-sync:open-url-in-chrome', (_event, url) => openUrlInChrome(url));
  ipcMain.handle('chrome-sync:open-login-in-chrome', (_event, payload) => openProviderLoginInChrome(payload || {}));
  ipcMain.on('sync-login-dialog:action', handleSyncDialogAction);

  setTimeout(() => { normalizeGoogleCookiesSameSiteNone().catch(() => {}); }, 2500);
  app.on('browser-window-focus', (_event, win) => {
    if (win && win.__isSyncLoginDialog) return;
    const pending = state.pendingBrowserLogin;
    if (!pending) return;
    if (Date.now() - pending.openedAt < 8000) return;
    state.pendingBrowserLogin = null;
    setTimeout(() => {
      showSyncLoginDialog('resync', [{ providerId: pending.providerId, label: pending.label, url: pending.url }]);
    }, 400);
  });
  ipcMain.handle('chrome-sync:open-plugin-folder', () => {
    const dir = ensurePluginDeployed() || state.pluginDir;
    if (dir) shell.openPath(dir);
    return dir;
  });
  ipcMain.handle('chrome-sync:open-chrome-extensions', () => {
    const exe = findChromeExecutable();
    if (!exe) return { ok: false, error: 'chrome_not_found' };
    try {
      const dir = ensurePluginDeployed() || state.pluginDir;
      runAutoImportPlugin(exe, dir);
      return { ok: true, autoImport: true };
    } catch (err) {
      return { ok: false, error: String(err?.message || err) };
    }
  });
}

module.exports = { initChromeLoginSync };
