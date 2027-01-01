// Native WebContentsView container manager.
// Some provider pages (currently Qwen CN / qwen-cn) must run as a real
// top-level document instead of inside an iframe: the page then sees
// window.top === window.self and its navigation requests carry
// Sec-Fetch-Dest: document, which avoids iframe-embedding risk control.
// Each native panel is a WebContentsView attached to the host BrowserWindow's
// contentView, positioned over the host's placeholder container.

const path = require('node:path');
const { app, BrowserWindow, WebContentsView, ipcMain } = require('electron');

const DEFAULT_PROVIDER_ID = 'qwen-cn';
const PROVIDER_CONFIGS = {
  'qwen-cn': {
    defaultUrl: 'https://www.qianwen.com/',
    allowedHostSuffixes: [
      'qianwen.com',
      'taobao.com',
      'alibaba.com',
      'alipay.com',
      'aliyun.com',
      'tmall.com',
      'alicdn.com'
    ]
  },
  // Duck.ai disables its composer/submit when embedded in an iframe (it works
  // normally as a top-level document), so run it in a native WebContentsView.
  'duck-ai': {
    defaultUrl: 'https://duck.ai/',
    allowedHostSuffixes: [
      'duck.ai'
    ]
  },
  xiaohuanxiong: {
    defaultUrl: 'https://xiaohuanxiong.com/work',
    allowedHostSuffixes: [
      'xiaohuanxiong.com'
    ]
  },
  xinghuo: {
    defaultUrl: 'https://xinghuo.xfyun.cn/desk',
    allowedHostSuffixes: [
      'xfyun.cn',
      'xf-yun.com'
    ]
  },
  'stepfun-studio': {
    defaultUrl: 'https://studio.stepfun.com/',
    allowedHostSuffixes: [
      'stepfun.com'
    ]
  }
};
const DEFAULT_URL = PROVIDER_CONFIGS[DEFAULT_PROVIDER_ID].defaultUrl;

function getProviderConfig(providerId) {
  return PROVIDER_CONFIGS[providerId] || PROVIDER_CONFIGS[DEFAULT_PROVIDER_ID];
}

function resolveProviderId(providerId) {
  return typeof providerId === 'string' && PROVIDER_CONFIGS[providerId]
    ? providerId
    : DEFAULT_PROVIDER_ID;
}

function isAllowedNativeNavUrl(rawUrl, providerId = DEFAULT_PROVIDER_ID) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  if (rawUrl === 'about:blank') return true;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    const suffixes = getProviderConfig(providerId).allowedHostSuffixes || [];
    return suffixes.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
  } catch {
    return false;
  }
}

function normalizeAttachUrl(rawUrl, providerId = DEFAULT_PROVIDER_ID) {
  if (typeof rawUrl === 'string' && /^https?:\/\//i.test(rawUrl) && isAllowedNativeNavUrl(rawUrl, providerId)) {
    return rawUrl;
  }
  return getProviderConfig(providerId).defaultUrl;
}

function normalizeBounds(rawBounds) {
  const source = rawBounds && typeof rawBounds === 'object' ? rawBounds : {};
  const toInt = (value) => {
    const num = Number(value);
    return Number.isFinite(num) ? Math.round(num) : 0;
  };
  const width = Math.max(0, toInt(source.width));
  const height = Math.max(0, toInt(source.height));
  const visible = source.visible !== false && width >= 1 && height >= 1;
  return {
    x: toInt(source.x),
    y: toInt(source.y),
    width,
    height,
    visible
  };
}

function createNativePanelManager({ attachInjection, focusHostUnifiedInput } = {}) {
  const entries = new Map(); // panelId -> entry
  const boundWindows = new Map(); // host webContents id -> win
  const handlersRegistered = [];

  function getHostWindow(event) {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || win.isDestroyed()) return null;
    return win;
  }

  function sendViewEvent(entry, payload) {
    try {
      const win = entry.hostWin;
      if (!win || win.isDestroyed()) return;
      win.webContents.send('ikun-native-view-event', {
        panelId: entry.panelId,
        ...payload
      });
    } catch {
      // Host window may be navigating or closing.
    }
  }

  function applyEntryVisibility(entry) {
    const win = entry.hostWin;
    const view = entry.view;
    if (!win || win.isDestroyed() || !view) return;
    let wcDestroyed = true;
    try {
      wcDestroyed = view.webContents.isDestroyed();
    } catch {
      wcDestroyed = true;
    }
    if (wcDestroyed) return;

    const bounds = entry.lastBounds;
    const hasCurrentSize = Boolean(bounds && bounds.width >= 4 && bounds.height >= 4);
    if (hasCurrentSize) {
      entry.lastSize = { width: bounds.width, height: bounds.height };
    }
    const size = hasCurrentSize
      ? { width: bounds.width, height: bounds.height }
      : (entry.lastSize || { width: 800, height: 600 });

    const canShow = Boolean(
      entry.desiredVisible &&
      bounds &&
      bounds.visible &&
      hasCurrentSize &&
      win.isVisible() &&
      !win.isMinimized()
    );

    // Keep the view attached to contentView even when hidden or scrolled offscreen:
    // removing it collapses Chromium's viewport to 0x0, which breaks Qwen's
    // virtualized message list and makes background send/export extract 0 turns.
    // Also never park it completely outside the window: Chromium marks a fully
    // off-window view as occluded and stops producing frames, so Qwen's send
    // flow adds the question bubble locally but never issues the chat request.
    // Leaving a 1x1 pixel inside the window's bottom-right corner keeps frames
    // alive while preserving the view's real innerWidth/innerHeight layout.
    try {
      if (!entry.childAttached) {
        win.contentView.addChildView(view);
        entry.childAttached = true;
      }
      if (canShow) {
        view.setBounds({
          x: bounds.x,
          y: bounds.y,
          width: size.width,
          height: size.height
        });
      } else {
        let cornerX = 0;
        let cornerY = 0;
        try {
          const [winWidth, winHeight] = win.getContentSize();
          cornerX = Math.max(0, Math.round(winWidth) - 1);
          cornerY = Math.max(0, Math.round(winHeight) - 1);
        } catch {
          // ignore and use top-left fallback
        }
        view.setBounds({
          x: cornerX,
          y: cornerY,
          width: size.width,
          height: size.height
        });
      }
    } catch (err) {
      console.warn('[native-panel] apply bounds failed:', err && err.message);
    }
  }

  function destroyEntry(panelId) {
    const entry = entries.get(panelId);
    if (!entry) return;
    entries.delete(panelId);
    const { view, hostWin } = entry;
    try {
      if (entry.childAttached && hostWin && !hostWin.isDestroyed()) {
        hostWin.contentView.removeChildView(view);
      }
    } catch {
      // ignore
    }
    entry.childAttached = false;
    try {
      if (view && !view.webContents.isDestroyed()) {
        if (typeof view.webContents.close === 'function') view.webContents.close();
        else if (typeof view.webContents.destroy === 'function') view.webContents.destroy();
      }
    } catch {
      // ignore
    }
  }

  function destroyEntriesForWindow(win) {
    const ids = [];
    for (const [panelId, entry] of entries) {
      if (entry.hostWin === win) ids.push(panelId);
    }
    ids.forEach(destroyEntry);
  }

  function hideEntriesForWindow(win) {
    for (const entry of entries.values()) {
      if (entry.hostWin !== win) continue;
      applyEntryVisibility(entry);
    }
  }

  function showEntriesForWindow(win) {
    for (const entry of entries.values()) {
      if (entry.hostWin === win) applyEntryVisibility(entry);
    }
  }

  // Hidden native views are parked at the window's bottom-right corner with a
  // 1px sliver inside the window (keeps Chromium producing frames). When the
  // window is resized/maximized the old corner can end up inside the new
  // viewport, so move hidden views to the updated corner.
  function repositionHiddenEntriesForWindow(win) {
    for (const entry of entries.values()) {
      if (entry.hostWin !== win) continue;
      const b = entry.lastBounds;
      const visible = Boolean(
        entry.desiredVisible &&
        b &&
        b.visible &&
        b.width >= 4 &&
        b.height >= 4 &&
        win.isVisible() &&
        !win.isMinimized()
      );
      if (!visible) applyEntryVisibility(entry);
    }
  }

  function bindHostWindow(win) {
    const id = win.webContents.id;
    if (boundWindows.has(id)) return;
    boundWindows.set(id, win);
    win.on('hide', () => hideEntriesForWindow(win));
    win.on('minimize', () => hideEntriesForWindow(win));
    win.on('show', () => showEntriesForWindow(win));
    win.on('restore', () => showEntriesForWindow(win));
    win.on('resize', () => repositionHiddenEntriesForWindow(win));
    win.on('maximize', () => repositionHiddenEntriesForWindow(win));
    win.on('unmaximize', () => repositionHiddenEntriesForWindow(win));
    win.on('enter-full-screen', () => repositionHiddenEntriesForWindow(win));
    win.on('leave-full-screen', () => repositionHiddenEntriesForWindow(win));
    // The host page reloaded or navigated away: its panel ids are gone, so
    // destroy the views it owned instead of leaking them.
    try {
      win.webContents.on('did-start-navigation', (_event, _url, isInPlace, isMainFrame) => {
        if (isMainFrame && !isInPlace) destroyEntriesForWindow(win);
      });
    } catch {
      // ignore
    }
    win.on('closed', () => {
      destroyEntriesForWindow(win);
      boundWindows.delete(id);
    });
  }

  function configureView(entry) {
    const view = entry.view;
    const wc = view.webContents;

    wc.setWindowOpenHandler(({ url: target }) => {
      // Keep provider-internal links inside the view; never launch the system browser.
      if (isAllowedNativeNavUrl(target, entry.providerId)) {
        try {
          wc.loadURL(target).catch(() => {});
        } catch {
          // ignore
        }
      }
      return { action: 'deny' };
    });

    wc.on('will-navigate', (event, target) => {
      if (!isAllowedNativeNavUrl(target, entry.providerId)) {
        event.preventDefault();
      }
    });

    wc.on('will-redirect', (event, target) => {
      if (!isAllowedNativeNavUrl(target, entry.providerId)) {
        event.preventDefault();
      }
    });

    wc.on('did-start-navigation', (_event, url, _isInPlace, isMainFrame) => {
      if (isMainFrame && typeof url === 'string' && url) {
        entry.url = url;
      }
    });

    wc.on('did-navigate', (_event, url) => {
      if (typeof url === 'string' && url) entry.url = url;
      sendViewEvent(entry, { type: 'did-navigate', url: wc.getURL() });
    });

    wc.on('did-navigate-in-page', (_event, url, isMainFrame) => {
      if (isMainFrame) {
        if (typeof url === 'string' && url) entry.url = url;
        sendViewEvent(entry, { type: 'did-navigate', url: wc.getURL() });
      }
    });

    wc.on('did-finish-load', () => {
      entry.loaded = true;
      sendViewEvent(entry, { type: 'did-finish-load', url: wc.getURL() });
    });

    wc.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL, isMainFrame) => {
      if (!isMainFrame) return;
      if (errorCode === -3) return; // ERR_ABORTED: superseded by a new navigation
      entry.loaded = false;
      sendViewEvent(entry, {
        type: 'did-fail-load',
        errorCode,
        errorDescription: String(errorDescription || ''),
        url: String(validatedURL || '')
      });
    });

    wc.on('before-input-event', (event, input) => {
      if (!input || input.type !== 'keyDown') return;
      const isAltQ = Boolean(input.alt) &&
        !input.control &&
        !input.meta &&
        !input.shift &&
        (input.code === 'KeyQ' || String(input.key || '').toLowerCase() === 'q');
      if (!isAltQ) return;
      event.preventDefault();
      if (typeof focusHostUnifiedInput === 'function') {
        try {
          focusHostUnifiedInput(entry.hostWin);
        } catch {
          // ignore focus failures
        }
      }
    });

    wc.on('render-process-gone', (_event, details) => {
      entry.loaded = false;
      sendViewEvent(entry, {
        type: 'render-process-gone',
        reason: String((details && details.reason) || '')
      });
    });

    wc.on('destroyed', () => {
      if (entries.get(entry.panelId) === entry) entries.delete(entry.panelId);
    });
  }

  function registerHandle(channel, handler) {
    ipcMain.handle(channel, handler);
    handlersRegistered.push(channel);
  }

  registerHandle('native-view:attach', (event, panelId, url, providerId) => {
    if (typeof panelId !== 'string' || !panelId) {
      return { ok: false, reason: 'invalid-panel-id' };
    }
    const win = getHostWindow(event);
    if (!win) return { ok: false, reason: 'no-window' };

    const resolvedProviderId = resolveProviderId(providerId);
    const nextUrl = normalizeAttachUrl(url, resolvedProviderId);
    let entry = entries.get(panelId);
    if (entry) {
      let usable = false;
      try {
        usable = entry.hostWin === win &&
          entry.providerId === resolvedProviderId &&
          !entry.view.webContents.isDestroyed();
      } catch {
        usable = false;
      }
      if (usable) {
        if (!entry.loaded && nextUrl !== entry.url) {
          entry.url = nextUrl;
          try {
            entry.view.webContents.loadURL(nextUrl).catch(() => {});
          } catch {
            // ignore
          }
        }
        return { ok: true, viewId: entry.view.webContents.id, url: entry.url, reused: true };
      }
      destroyEntry(panelId);
      entry = null;
    }

    const view = new WebContentsView({
      webPreferences: {
        session: win.webContents.session,
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: false,
        nodeIntegration: false,
        sandbox: false,
        backgroundThrottling: false,
        additionalArguments: [
          `--ikun-native-panel=${resolvedProviderId}`,
          `--ikun-native-panel-id=${panelId}`
        ]
      }
    });

    try {
      if (typeof view.setBackgroundColor === 'function') {
        view.setBackgroundColor('#ffffff');
      }
    } catch {
      // ignore
    }

    entry = {
      panelId,
      providerId: resolvedProviderId,
      view,
      hostWin: win,
      lastBounds: null,
      lastSize: null,
      desiredVisible: false,
      childAttached: false,
      url: nextUrl,
      loaded: false
    };
    entries.set(panelId, entry);

    bindHostWindow(win);
    configureView(entry);
    if (typeof attachInjection === 'function') {
      attachInjection(view.webContents, { includeMainFrame: true });
    }

    try {
      view.webContents.loadURL(nextUrl).catch((err) => {
        console.warn('[native-panel] load failed:', err && err.message);
      });
    } catch (err) {
      console.warn('[native-panel] load threw:', err && err.message);
    }

    return { ok: true, viewId: view.webContents.id, url: nextUrl };
  });

  registerHandle('native-view:set-bounds', (event, panelId, rawBounds) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    const bounds = normalizeBounds(rawBounds);
    entry.lastBounds = bounds;
    entry.desiredVisible = bounds.visible;
    applyEntryVisibility(entry);
    return { ok: true, visible: entry.childAttached };
  });

  registerHandle('native-view:send', (event, panelId, message) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      if (entry.view.webContents.isDestroyed()) return { ok: false, reason: 'destroyed' };
      entry.view.webContents.send('ikun-native-host-message', message);
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  registerHandle('native-view:reload', async (event, panelId, url) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      const wc = entry.view.webContents;
      if (wc.isDestroyed()) return { ok: false, reason: 'destroyed' };
      entry.loaded = false;
      if (typeof url === 'string' && /^https?:\/\//i.test(url) && isAllowedNativeNavUrl(url, entry.providerId)) {
        if (url === wc.getURL()) wc.reload();
        else await wc.loadURL(url);
      } else {
        wc.reload();
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  registerHandle('native-view:destroy', (event, panelId) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    destroyEntry(panelId);
    return { ok: true };
  });

  registerHandle('native-view:focus', (event, panelId) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      entry.view.webContents.focus();
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  registerHandle('native-view:insert-text', (event, panelId, text) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      const wc = entry.view.webContents;
      if (wc.isDestroyed()) return { ok: false, reason: 'destroyed' };
      if (typeof text !== 'string' || !text) return { ok: false, reason: 'empty-text' };
      wc.focus();
      wc.insertText(text);
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  registerHandle('native-view:press-enter', (event, panelId) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      const wc = entry.view.webContents;
      if (wc.isDestroyed()) return { ok: false, reason: 'destroyed' };
      wc.focus();
      wc.sendInputEvent({ type: 'keyDown', keyCode: 'Enter' });
      wc.sendInputEvent({ type: 'char', keyCode: '\r' });
      wc.sendInputEvent({ type: 'keyUp', keyCode: 'Enter' });
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  registerHandle('native-view:click-at', (event, panelId, rawX, rawY) => {
    const win = getHostWindow(event);
    const entry = entries.get(panelId);
    if (!win || !entry || entry.hostWin !== win) return { ok: false, reason: 'not-found' };
    try {
      const wc = entry.view.webContents;
      if (wc.isDestroyed()) return { ok: false, reason: 'destroyed' };
      const x = Math.round(Number(rawX));
      const y = Math.round(Number(rawY));
      if (!Number.isFinite(x) || !Number.isFinite(y) || x < 0 || y < 0) {
        return { ok: false, reason: 'invalid-point' };
      }
      wc.focus();
      wc.sendInputEvent({ type: 'mouseMove', x, y });
      wc.sendInputEvent({ type: 'mouseDown', x, y, button: 'left', clickCount: 1 });
      wc.sendInputEvent({ type: 'mouseUp', x, y, button: 'left', clickCount: 1 });
      return { ok: true };
    } catch (err) {
      return { ok: false, reason: String((err && err.message) || err) };
    }
  });

  ipcMain.on('ikun-native-view-message', (event, payload) => {
    if (!payload || typeof payload !== 'object') return;
    const panelId = payload.panelId;
    if (typeof panelId !== 'string' || !panelId) return;
    const entry = entries.get(panelId);
    if (!entry) return;
    try {
      if (entry.view.webContents.isDestroyed()) return;
      if (entry.view.webContents.id !== event.sender.id) return;
    } catch {
      return;
    }
    const win = entry.hostWin;
    if (!win || win.isDestroyed()) return;
    try {
      win.webContents.send('ikun-native-view-message-to-host', {
        panelId,
        data: payload.data
      });
    } catch (err) {
      console.warn('[native-panel] forward message failed:', err && err.message);
    }
  });

  app.on('will-quit', () => {
    for (const panelId of [...entries.keys()]) destroyEntry(panelId);
  });

  return {
    destroyAll() {
      for (const panelId of [...entries.keys()]) destroyEntry(panelId);
    },
    getEntryCount() {
      return entries.size;
    },
    dispose() {
      for (const channel of handlersRegistered) {
        try {
          ipcMain.removeHandler(channel);
        } catch {
          // ignore
        }
      }
      handlersRegistered.length = 0;
      for (const panelId of [...entries.keys()]) destroyEntry(panelId);
      boundWindows.clear();
    }
  };
}

function setupNativePanelManager(options = {}) {
  return createNativePanelManager(options);
}

module.exports = {
  setupNativePanelManager,
  isAllowedNativeNavUrl
};
