// Panelize Desktop - preload shim
// Runs in every frame (nodeIntegrationInSubFrames). In the top frame it emulates the
// chrome.* extension APIs used by the multi-panel page; in provider iframes it exposes a
// minimal __pzFrameChrome object used by the injected content scripts.

const { ipcRenderer } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { ZH_TOOLTIP_TITLES, ZH_TEXTS, ZH_PLACEHOLDERS } = require('./zh-dictionary.js');

const SCHEME = 'panelize';
const HOST = 'ext';
const EXT_ORIGIN = `${SCHEME}://${HOST}`;
const EXT_DIR = path.join(__dirname, 'extension');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(EXT_DIR, 'manifest.json'), 'utf8'));
const RUNTIME_ID = 'ext';

// Native WebContentsView panels (e.g. Qwen CN) are created by the main process
// with these additionalArguments so this preload knows it is running inside a
// provider page hosted by the native top-level container, not inside the host
// Multi-Panel page or a regular iframe.
const NATIVE_PANEL_ARG_PREFIX = '--ikun-native-panel=';
const NATIVE_PANEL_ID_ARG_PREFIX = '--ikun-native-panel-id=';
const nativePanelInfo = (() => {
  try {
    const argv = Array.isArray(process.argv) ? process.argv : [];
    const providerArg = argv.find(
      (arg) => typeof arg === 'string' && arg.startsWith(NATIVE_PANEL_ARG_PREFIX)
    );
    if (!providerArg) return null;
    const providerId = providerArg.slice(NATIVE_PANEL_ARG_PREFIX.length) || 'qwen-cn';
    const idArg = argv.find(
      (arg) => typeof arg === 'string' && arg.startsWith(NATIVE_PANEL_ID_ARG_PREFIX)
    );
    const panelId = idArg ? idArg.slice(NATIVE_PANEL_ID_ARG_PREFIX.length) : providerId;
    return { providerId, panelId };
  } catch {
    return null;
  }
})();
const isNativePanel = Boolean(nativePanelInfo);

// Do not expose unread/notification counts as a Windows taskbar badge.
// Some AI pages call the Web App Badging API (navigator.setAppBadge), which
// otherwise shows a number badge on IkunChat's taskbar icon. Keep the API
// callable but make it a no-op, and clear any badge already present.
try {
  const ignoreAppBadge = () => Promise.resolve();
  try {
    Object.defineProperty(Navigator.prototype, 'setAppBadge', {
      configurable: true,
      writable: true,
      value: ignoreAppBadge
    });
  } catch {
    // ignore
  }
  try {
    Object.defineProperty(navigator, 'setAppBadge', {
      configurable: true,
      writable: true,
      value: ignoreAppBadge
    });
  } catch {
    // ignore
  }
  if (typeof navigator.clearAppBadge === 'function') {
    navigator.clearAppBadge().catch(() => {});
  }
} catch {
  // ignore
}

// Match real Chrome browser fingerprints that Qwen risk control checks.
// Electron natively exposes only the Chromium UA brand, an empty window.chrome,
// and a non-Chrome Accept-Language header, which can trigger slider verification.
function installStealthOverrides() {
  try {
    const navProto = Navigator.prototype;
    const webdriverDesc = Object.getOwnPropertyDescriptor(navProto, 'webdriver');
    if (!webdriverDesc || webdriverDesc.configurable) {
      Object.defineProperty(navProto, 'webdriver', {
        configurable: true,
        enumerable: true,
        get: () => false
      });
    }
  } catch {
    // ignore
  }

  try {
    const navProto = Navigator.prototype;
    const primaryLanguage = navigator.language || 'zh-CN';
    const languageList = primaryLanguage === 'zh-CN'
      ? ['zh-CN', 'zh']
      : [primaryLanguage, primaryLanguage.split('-')[0]].filter(Boolean);
    Object.defineProperty(navProto, 'language', {
      configurable: true,
      enumerable: true,
      get: () => primaryLanguage
    });
    Object.defineProperty(navProto, 'languages', {
      configurable: true,
      enumerable: true,
      get: () => languageList.slice()
    });
  } catch {
    // ignore
  }

  try {
    const navProto = Navigator.prototype;
    const uaDataProto = typeof NavigatorUAData !== 'undefined' ? NavigatorUAData.prototype : null;
    const uaDataDescriptor = uaDataProto
      ? Object.getOwnPropertyDescriptor(navProto, 'userAgentData')
      : null;
    if (uaDataProto && uaDataDescriptor && typeof uaDataDescriptor.get === 'function') {
      const nativeUAData = (() => {
        try {
          return uaDataDescriptor.get.call(navigator);
        } catch {
          return null;
        }
      })();
      if (nativeUAData) {
        const fullVersion = String((process.versions && process.versions.chrome) || '');
        const uaMatch = /Chrome\/(\d+)/.exec(navigator.userAgent || '');
        const major = fullVersion.split('.')[0] || (uaMatch ? uaMatch[1] : '156');
        const full = fullVersion.includes('.') ? fullVersion : major + '.0.0.0';
        const baseBrands = () => [
          { brand: 'Not:A-Brand', version: '8' },
          { brand: 'Chromium', version: major },
          { brand: 'Google Chrome', version: major }
        ];
        const fullBrands = () => [
          { brand: 'Not:A-Brand', version: '8.0.0.0' },
          { brand: 'Chromium', version: full },
          { brand: 'Google Chrome', version: full }
        ];
        const nativeHEV = typeof nativeUAData.getHighEntropyValues === 'function'
          ? nativeUAData.getHighEntropyValues.bind(nativeUAData)
          : null;
        const fake = Object.create(uaDataProto);
        Object.defineProperties(fake, {
          brands: { configurable: true, enumerable: false, get: () => baseBrands() },
          mobile: { configurable: true, enumerable: false, get: () => false },
          platform: { configurable: true, enumerable: false, get: () => 'Windows' },
          getHighEntropyValues: {
            configurable: true,
            writable: true,
            enumerable: false,
            value: async (hints = []) => {
              let result = {};
              if (nativeHEV) {
                try {
                  result = await nativeHEV(hints);
                } catch {
                  result = {};
                }
              }
              const out = { ...result, brands: baseBrands(), mobile: false, platform: 'Windows' };
              if (Array.isArray(hints) && hints.includes('fullVersionList')) {
                out.fullVersionList = fullBrands();
              }
              if (Array.isArray(hints) && hints.includes('uaFullVersion')) {
                out.uaFullVersion = full;
              }
              return out;
            }
          },
          toJSON: {
            configurable: true,
            writable: true,
            enumerable: false,
            value: () => ({ brands: baseBrands(), mobile: false, platform: 'Windows' })
          }
        });
        Object.defineProperty(navProto, 'userAgentData', {
          configurable: true,
          enumerable: true,
          get: () => fake
        });
      }
    }
  } catch {
    // ignore
  }

  try {
    const isTop = window.top === window;
    // Native panel views are top-level provider documents, not the extension
    // host page: give them the same Chrome-like window.chrome shape as iframes.
    if (!isTop || isNativePanel) {
      const chromeObj = window.chrome && typeof window.chrome === 'object' ? window.chrome : {};
      if (!chromeObj.app) {
        chromeObj.app = {
          isInstalled: false,
          InstallState: { DISABLED: 'disabled', INSTALLED: 'installed', NOT_INSTALLED: 'not_installed' },
          RunningState: { CANNOT_RUN: 'cannot_run', READY_TO_RUN: 'ready_to_run', RUNNING: 'running' },
          getDetails: () => null,
          getIsInstalled: () => false,
          installState: () => 'not_installed',
          runningState: () => 'cannot_run'
        };
      }
      if (typeof chromeObj.csi !== 'function') {
        chromeObj.csi = () => ({
          startE: Math.round(performance.timeOrigin || Date.now()),
          onloadT: performance.timing ? performance.timing.domContentLoadedEventEnd : 0,
          pageT: typeof performance.now === 'function' ? performance.now() : 0,
          tran: 15
        });
      }
      if (typeof chromeObj.loadTimes !== 'function') {
        chromeObj.loadTimes = () => {
          const now = Date.now();
          const timing = performance.timing || {};
          return {
            commitLoadTime: (timing.responseEnd || now) / 1000,
            connectionInfo: 'h2',
            finishDocumentLoadTime: (timing.domContentLoadedEventEnd || now) / 1000,
            finishLoadTime: (timing.loadEventEnd || now) / 1000,
            firstPaintTime: (timing.responseStart || now) / 1000,
            firstPaintAfterLoadTime: 0,
            navigationType: 'Other',
            npnNegotiatedProtocol: 'h2',
            requestTime: (timing.requestStart || now) / 1000,
            startLoadTime: (timing.navigationStart || now) / 1000,
            wasAlternateProtocolAvailable: false,
            wasFetchedViaSpdy: true,
            wasNpnNegotiated: true
          };
        };
      }
      if (window.chrome !== chromeObj) window.chrome = chromeObj;
    }
  } catch {
    // ignore
  }
}

installStealthOverrides();

function createEvent() {
  const listeners = new Set();
  return {
    addListener(fn) {
      if (typeof fn === 'function') listeners.add(fn);
    },
    removeListener(fn) {
      listeners.delete(fn);
    },
    hasListener(fn) {
      return listeners.has(fn);
    },
    hasListeners() {
      return listeners.size > 0;
    },
    _emit(...args) {
      for (const fn of [...listeners]) {
        try {
          fn(...args);
        } catch (err) {
          console.error('[shim event listener error]', err);
        }
      }
    }
  };
}

// ---------------------------------------------------------------------------
// i18n messages (sync read from disk)
// ---------------------------------------------------------------------------
function normalizeLocale(locale) {
  if (!locale) return 'en';
  const lower = String(locale).toLowerCase();
  if (lower.startsWith('zh')) {
    if (lower.includes('tw') || lower.includes('hk') || lower.includes('hant')) return 'zh_TW';
    return 'zh_CN';
  }
  return 'en';
}

const messageCache = {};
function loadMessages(locale) {
  if (messageCache[locale]) return messageCache[locale];
  try {
    const raw = fs.readFileSync(path.join(EXT_DIR, '_locales', locale, 'messages.json'), 'utf8');
    messageCache[locale] = JSON.parse(raw);
  } catch {
    messageCache[locale] = {};
  }
  return messageCache[locale];
}

function i18nGetMessage(key, substitutions) {
  const locale = normalizeLocale(navigator.language);
  let entry = loadMessages(locale)[key] || loadMessages('en')[key];
  if (!entry) return '';
  let msg = entry.message || '';
  const subs = substitutions === undefined || substitutions === null
    ? []
    : Array.isArray(substitutions) ? substitutions : [substitutions];
  subs.forEach((sub, index) => {
    const value = String(sub);
    msg = msg.replace(new RegExp(`\\$${index + 1}`, 'g'), value);
  });
  if (entry.placeholders) {
    for (const [name, cfg] of Object.entries(entry.placeholders)) {
      const content = cfg.content || '';
      const m = /\$(\d+)/.exec(content);
      if (m) {
        const idx = Number(m[1]) - 1;
        if (subs[idx] !== undefined) {
          msg = msg.replace(new RegExp(`\\$${name}\\$`, 'gi'), String(subs[idx]));
        }
      }
    }
  }
  return msg;
}

// ---------------------------------------------------------------------------
// storage area factory
// ---------------------------------------------------------------------------
function normalizeGetResult(all, keys) {
  if (keys === null || keys === undefined) return { ...all };
  if (typeof keys === 'string') {
    return Object.prototype.hasOwnProperty.call(all, keys) ? { [keys]: all[keys] } : {};
  }
  if (Array.isArray(keys)) {
    const out = {};
    for (const key of keys) {
      if (Object.prototype.hasOwnProperty.call(all, key)) out[key] = all[key];
    }
    return out;
  }
  if (typeof keys === 'object') {
    const out = {};
    for (const [key, def] of Object.entries(keys)) {
      out[key] = Object.prototype.hasOwnProperty.call(all, key) ? all[key] : def;
    }
    return out;
  }
  return {};
}

function makeStorageArea(area, onChangedEvent) {
  return {
    get(keys, callback) {
      const promise = ipcRenderer
        .invoke('storage:get-all', area)
        .then((all) => normalizeGetResult(all, keys));
      if (typeof callback === 'function') {
        promise.then((res) => callback(res)).catch(() => callback({}));
        return undefined;
      }
      return promise;
    },
    set(items, callback) {
      const promise = ipcRenderer.invoke('storage:set', area, items || {}).then(() => undefined);
      if (typeof callback === 'function') {
        promise.then(() => callback()).catch(() => callback());
        return undefined;
      }
      return promise;
    },
    remove(keys, callback) {
      const list = Array.isArray(keys) ? keys : [keys];
      const promise = ipcRenderer.invoke('storage:remove', area, list).then(() => undefined);
      if (typeof callback === 'function') {
        promise.then(() => callback()).catch(() => callback());
        return undefined;
      }
      return promise;
    },
    clear(callback) {
      const promise = ipcRenderer.invoke('storage:clear', area).then(() => undefined);
      if (typeof callback === 'function') {
        promise.then(() => callback()).catch(() => callback());
        return undefined;
      }
      return promise;
    },
    onChanged: onChangedEvent
  };
}

// ---------------------------------------------------------------------------
// Main-frame chrome shim
// ---------------------------------------------------------------------------
function installMainChrome() {
  const storageOnChanged = createEvent();
  const runtimeOnMessage = createEvent();
  const permissionsOnAdded = createEvent();
  const permissionsOnRemoved = createEvent();
  const tabsOnAttached = createEvent();
  const tabsOnUpdated = createEvent();
  const tabsOnRemoved = createEvent();
  const cookiesOnChanged = createEvent();
  const commandsOnCommand = createEvent();
  const actionOnClicked = createEvent();
  const contextMenusOnClicked = createEvent();
  const windowsOnFocusChanged = createEvent();
  const tabsOnActivated = createEvent();
  const installationsOnInstalled = createEvent();
  const runtimeOnStartup = createEvent();
  const runtimeOnConnect = createEvent();

  ipcRenderer.on('storage:changed', (_event, changes, area) => {
    storageOnChanged._emit(changes, area);
  });

  ipcRenderer.on('runtime:message', (_event, message) => {
    runtimeOnMessage._emit(message, { id: RUNTIME_ID }, () => {});
  });

  const pendingBackgroundReplies = new Map();
  ipcRenderer.on('runtime:message-response', (_event, requestId, response) => {
    const resolver = pendingBackgroundReplies.get(requestId);
    if (resolver) {
      pendingBackgroundReplies.delete(requestId);
      resolver(response);
    }
  });

  const storage = {
    local: makeStorageArea('local', storageOnChanged),
    sync: makeStorageArea('sync', storageOnChanged),
    session: makeStorageArea('session', storageOnChanged),
    onChanged: storageOnChanged
  };

  const wrapCallback = (promise, callback) => {
    if (typeof callback === 'function') {
      promise.then((r) => callback(r)).catch(() => callback(undefined));
      return undefined;
    }
    return promise;
  };

  const runtime = {
    id: RUNTIME_ID,
    lastError: undefined,
    getURL(resourcePath) {
      const clean = String(resourcePath || '').replace(/^\/+/, '');
      return `${EXT_ORIGIN}/${clean}`;
    },
    getManifest() {
      return JSON.parse(JSON.stringify(MANIFEST));
    },
    getContexts() {
      return Promise.resolve([
        {
          contextType: 'TAB',
          documentId: 'main',
          documentUrl: location.href,
          frameId: 0,
          tabId: 1,
          windowId: 1
        }
      ]);
    },
    sendMessage(message, callback) {
      const promise = ipcRenderer
        .invoke('runtime:send-message', message)
        .then((res) => (res === undefined ? undefined : res))
        .catch(() => undefined);
      return wrapCallback(promise, callback);
    },
    openOptionsPage() {
      ipcRenderer.invoke('app:open-options');
      return Promise.resolve();
    },
    getPlatformInfo(cb) {
      const info = { os: 'win', arch: 'x86-64' };
      if (typeof cb === 'function') cb(info);
      return Promise.resolve(info);
    },
    onMessage: runtimeOnMessage,
    onInstalled: installationsOnInstalled,
    onStartup: runtimeOnStartup,
    onConnect: runtimeOnConnect,
    connect() {
      return { postMessage() {}, disconnect() {}, onMessage: createEvent(), onDisconnect: createEvent() };
    }
  };

  const i18n = {
    getUILanguage() {
      return navigator.language || 'zh-CN';
    },
    getMessage(key, substitutions) {
      return i18nGetMessage(key, substitutions);
    }
  };

  const permissions = {
    contains() {
      return Promise.resolve(true);
    },
    request() {
      return Promise.resolve(true);
    },
    remove() {
      return Promise.resolve(true);
    },
    getAll() {
      return Promise.resolve({ permissions: MANIFEST.permissions || [], origins: MANIFEST.host_permissions || [] });
    },
    onAdded: permissionsOnAdded,
    onRemoved: permissionsOnRemoved
  };

  const scripting = {
    getRegisteredContentScripts() {
      return ipcRenderer.invoke('scripting:get');
    },
    registerContentScripts(scripts) {
      return ipcRenderer.invoke('scripting:register', scripts || []);
    },
    unregisterContentScripts(filter) {
      return ipcRenderer.invoke('scripting:unregister', filter || {});
    },
    executeScript() {
      return Promise.resolve([]);
    }
  };

  const declarativeNetRequest = {
    // 桌面版主进程会统一移除 iframe 的 X-Frame-Options / CSP 限制，
    // 这里按 Chrome 145 能力上报 topDomains，放开自定义 AI 网站的添加与启用。
    RuleConditionKeys: { TOP_DOMAINS: 'topDomains' },
    getDynamicRules() {
      return Promise.resolve([]);
    },
    updateDynamicRules() {
      return Promise.resolve();
    },
    getSessionRules() {
      return Promise.resolve([]);
    },
    updateSessionRules() {
      return Promise.resolve();
    },
    getEnabledRulesets() {
      return Promise.resolve(['bypass_headers']);
    },
    updateEnabledRulesets() {
      return Promise.resolve();
    }
  };

  const tabs = {
    create(props = {}, cb) {
      const p = ipcRenderer.invoke('tab:create', props).then((r) => ({
        id: r.id,
        windowId: r.windowId,
        url: r.url,
        active: true
      }));
      return wrapCallback(p, cb);
    },
    getCurrent(cb) {
      const p = ipcRenderer.invoke('tab:current').then((t) => t || null);
      return wrapCallback(p, cb);
    },
    query(query, cb) {
      const p = ipcRenderer.invoke('tab:query', query || {});
      return wrapCallback(p, cb);
    },
    update(tabId, props, cb) {
      const p = ipcRenderer.invoke('tab:update', tabId, props || {});
      return wrapCallback(p, cb);
    },
    remove(tabIds, cb) {
      const list = Array.isArray(tabIds) ? tabIds : [tabIds];
      const p = Promise.all(list.map((id) => ipcRenderer.invoke('tab:remove', id))).then(() => undefined);
      return wrapCallback(p, cb);
    },
    sendMessage() {
      return Promise.resolve(undefined);
    },
    captureVisibleTab(windowId, options, cb) {
      const p = ipcRenderer.invoke('capture:visible');
      return wrapCallback(p, cb);
    },
    onAttached: tabsOnAttached,
    onUpdated: tabsOnUpdated,
    onRemoved: tabsOnRemoved,
    onActivated: tabsOnActivated
  };

  const windows = {
    getCurrent(cb) {
      const p = ipcRenderer.invoke('win:current');
      return wrapCallback(p, cb);
    },
    getAll(details, cb) {
      if (typeof details === 'function') {
        cb = details;
      }
      const p = ipcRenderer.invoke('win:get-all');
      return wrapCallback(p, cb);
    },
    create(props = {}, cb) {
      const p = ipcRenderer.invoke('win:create', props).then((r) => ({
        id: r.windowId,
        type: props.type === 'popup' ? 'popup' : 'normal',
        tabs: [{ id: r.tabId, windowId: r.windowId, url: r.url, active: true }]
      }));
      return wrapCallback(p, cb);
    },
    update(id, props, cb) {
      const p = ipcRenderer.invoke('win:update', id, props || {});
      return wrapCallback(p, cb);
    },
    onFocusChanged: windowsOnFocusChanged
  };

  const cookies = {
    getAll(details, cb) {
      const p = ipcRenderer.invoke('cookies:getAll', details || {});
      return wrapCallback(p, cb);
    },
    set(details, cb) {
      const p = ipcRenderer.invoke('cookies:set', details || {});
      return wrapCallback(p, cb);
    },
    remove(details, cb) {
      const p = ipcRenderer.invoke('cookies:remove', details || {});
      return wrapCallback(p, cb);
    },
    onChanged: cookiesOnChanged
  };

  const commands = {
    getAll(cb) {
      const list = [
        { name: '_execute_action', shortcut: 'Ctrl+Shift+E', description: 'Open IkunChat' },
        { name: 'open-prompt-library', shortcut: 'Ctrl+Shift+L', description: 'Open Prompt Library' }
      ];
      if (typeof cb === 'function') cb(list);
      return Promise.resolve(list);
    },
    onCommand: commandsOnCommand
  };

  const action = {
    onClicked: actionOnClicked,
    setBadgeText() {},
    setPopup() {}
  };

  const contextMenus = {
    removeAll(cb) {
      if (typeof cb === 'function') cb();
      return Promise.resolve();
    },
    create() {
      return 'menu';
    },
    update() {},
    onClicked: contextMenusOnClicked
  };

  const management = {
    getSelf(cb) {
      const info = {
        id: RUNTIME_ID,
        name: MANIFEST.short_name || 'IkunChat',
        version: MANIFEST.version,
        installType: 'development'
      };
      if (typeof cb === 'function') cb(info);
      return Promise.resolve(info);
    }
  };

  window.chrome = {
    runtime,
    storage,
    i18n,
    permissions,
    scripting,
    declarativeNetRequest,
    tabs,
    windows,
    cookies,
    commands,
    action,
    contextMenus,
    management
  };

  // Bridge used by the Multi-Panel host page to drive native WebContentsView
  // panels (Qwen CN). Kept non-enumerable so page code is unaffected.
  try {
    Object.defineProperty(window, '__ikunNativePanelBridge', {
      value: {
        isAvailable: true,
        attach: (panelId, url, providerId) => ipcRenderer.invoke('native-view:attach', panelId, url, providerId),
        setBounds: (panelId, bounds) => ipcRenderer.invoke('native-view:set-bounds', panelId, bounds),
        send: (panelId, message) => ipcRenderer.invoke('native-view:send', panelId, message),
        reload: (panelId, url) => ipcRenderer.invoke('native-view:reload', panelId, url),
        destroy: (panelId) => ipcRenderer.invoke('native-view:destroy', panelId),
        focus: (panelId) => ipcRenderer.invoke('native-view:focus', panelId),
        onViewMessage: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-native-view-message-to-host', (_event, payload) => cb(payload));
        },
        onViewEvent: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-native-view-event', (_event, payload) => cb(payload));
        },
        openLoginWindow: (providerId, url) => ipcRenderer.invoke('auth:open-login-window', { providerId, url }),
        onLoginWindowClosed: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-login-window-closed', (_event, payload) => cb(payload));
        },
        onChromeLoginSynced: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-chrome-login-synced', (_event, payload) => cb(payload));
        },
        onChromeSyncStatus: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-chrome-sync-status', (_event, payload) => cb(payload));
        },
        getChromeSyncStatus: () => ipcRenderer.invoke('chrome-sync:get-status'),
        requestChromeSync: (opts) => ipcRenderer.invoke('chrome-sync:request', opts || {}),
        onGeminiFrameRecover: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-gemini-frame-recover', (_event, data) => cb(data));
        },
        onPanelFrameFailed: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-panel-frame-failed', (_event, data) => cb(data));
        },
        onPanelFrameNavigated: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-panel-frame-navigated', (_event, data) => cb(data));
        },
        openChromeSyncPluginFolder: () => ipcRenderer.invoke('chrome-sync:open-plugin-folder'),
        openChromeExtensionsPage: () => ipcRenderer.invoke('chrome-sync:open-chrome-extensions'),
        openChromeSyncSettings: () => ipcRenderer.invoke('app:open-chrome-sync-settings'),
        openInChrome: (url) => ipcRenderer.invoke('chrome-sync:open-url-in-chrome', url),
        openLoginInChrome: (payload) => ipcRenderer.invoke('chrome-sync:open-login-in-chrome', payload || {}),
        onOpenChromeSyncSection: (cb) => {
          if (typeof cb !== 'function') return;
          ipcRenderer.on('ikun-open-chrome-sync-section', () => cb());
        }
      },
      enumerable: false,
      configurable: false,
      writable: false
    });
  } catch {
    // ignore
  }

  // Desktop adaptation: the "tab mode / popup mode" switch is a browser-only concept.
  const applyDesktopStyles = () => {
    if (!location.pathname.includes('multi-panel')) return;
    try {
      const style = document.createElement('style');
      style.textContent = '#toggle-open-mode-btn { display: none !important; }';
      document.head.appendChild(style);
    } catch {
      // ignore
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyDesktopStyles);
  } else {
    applyDesktopStyles();
  }
}

// ---------------------------------------------------------------------------
// 中文界面补全：把扩展中硬编码为英文的按钮提示（title / aria-label / placeholder）
// 以及弹窗、动态文案翻成中文。仅在界面语言为中文时生效。
// ---------------------------------------------------------------------------
function installZhLocalization() {
  const ATTR_DICT = Object.assign({}, ZH_TOOLTIP_TITLES, ZH_TEXTS, ZH_PLACEHOLDERS);
  const TEXT_DICT = Object.assign({}, ZH_TEXTS, ZH_TOOLTIP_TITLES);
  const ATTRS = ['title', 'aria-label', 'placeholder'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'IFRAME', 'TEXTAREA']);
  let enabled = String(navigator.language || '').toLowerCase().startsWith('zh');
  let started = false;
  const trackedTextNodes = new Map();
  const trackedAttrElements = new Map();

  const isZhSetting = (value) => {
    if (value === null || value === undefined) {
      return String(navigator.language || '').toLowerCase().startsWith('zh');
    }
    return String(value).toLowerCase().startsWith('zh');
  };

  const translateAttr = (value) => {
    if (!enabled || typeof value !== 'string') return null;
    const key = value.trim();
    return Object.prototype.hasOwnProperty.call(ATTR_DICT, key) ? ATTR_DICT[key] : null;
  };

  const translateText = (value) => {
    if (!enabled || typeof value !== 'string') return null;
    const key = value.trim();
    return Object.prototype.hasOwnProperty.call(TEXT_DICT, key) ? TEXT_DICT[key] : null;
  };

  const processAttrElement = (el) => {
    if (!el || el.nodeType !== 1 || !enabled) return;
    for (const name of ATTRS) {
      if (!el.hasAttribute(name)) continue;
      const current = el.getAttribute(name);
      const next = translateAttr(current);
      if (next === null || next === current) continue;
      let attrMap = trackedAttrElements.get(el);
      if (!attrMap) {
        attrMap = new Map();
        trackedAttrElements.set(el, attrMap);
      }
      const existing = attrMap.get(name);
      if (existing && current === existing.translated) {
        existing.translated = next;
      } else {
        attrMap.set(name, { original: current, translated: next });
      }
      el.setAttribute(name, next);
    }
  };

  const processTextNode = (node) => {
    if (!node || node.nodeType !== 3 || !enabled) return;
    const parent = node.parentElement;
    if (parent && SKIP_TAGS.has(parent.tagName)) return;
    const raw = node.nodeValue || '';
    const next = translateText(raw);
    if (next === null || next === raw) return;
    const existing = trackedTextNodes.get(node);
    if (existing && raw === existing.translated) {
      existing.translated = next;
    } else {
      trackedTextNodes.set(node, { original: raw, translated: next });
    }
    node.nodeValue = next;
  };

  const processNode = (node) => {
    if (!node || !enabled) return;
    if (node.nodeType === 3) {
      processTextNode(node);
      return;
    }
    if (node.nodeType !== 1) return;
    processAttrElement(node);
    if (SKIP_TAGS.has(node.tagName)) return;
    for (const child of node.childNodes) processNode(child);
  };

  const restoreAll = () => {
    for (const [node, record] of trackedTextNodes) {
      if (node.nodeValue === record.translated) node.nodeValue = record.original;
    }
    trackedTextNodes.clear();
    for (const [el, attrMap] of trackedAttrElements) {
      for (const [name, record] of attrMap) {
        if (el.getAttribute(name) === record.translated) el.setAttribute(name, record.original);
      }
    }
    trackedAttrElements.clear();
  };

  const scan = () => {
    if (!enabled) return;
    if (!document.body) return;
    processNode(document.body);
    if (document.documentElement && document.documentElement !== document.body) {
      processAttrElement(document.documentElement);
    }
  };

  const startObserver = () => {
    if (started) return;
    started = true;
    const observer = new MutationObserver((mutations) => {
      if (!enabled) return;
      for (const m of mutations) {
        if (m.type === 'attributes') {
          processAttrElement(m.target);
        } else if (m.type === 'characterData') {
          processTextNode(m.target);
        } else if (m.type === 'childList') {
          for (const added of m.addedNodes) processNode(added);
        }
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  };

  const boot = () => {
    scan();
    startObserver();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // 原生 alert / confirm 弹窗正文翻译（弹窗按钮由系统提供，已是中文）
  try {
    const nativeAlert = window.alert;
    const nativeConfirm = window.confirm;
    if (typeof nativeAlert === 'function') {
      window.alert = function (message, ...rest) {
        const translated = translateText(String(message));
        return nativeAlert.call(window, translated !== null ? translated : message, ...rest);
      };
    }
    if (typeof nativeConfirm === 'function') {
      window.confirm = function (message, ...rest) {
        const translated = translateText(String(message));
        return nativeConfirm.call(window, translated !== null ? translated : message, ...rest);
      };
    }
  } catch {
    // ignore
  }

  const applyLanguageState = (nowEnabled) => {
    if (nowEnabled === enabled) {
      if (enabled) scan();
      return;
    }
    enabled = nowEnabled;
    if (enabled) scan();
    else restoreAll();
  };

  // 读取并监听界面语言设置：切到中文时启用翻译，切到其他语言时恢复英文原文
  try {
    chrome.storage.sync.get({ language: null }).then((res) => {
      applyLanguageState(isZhSetting(res ? res.language : null));
    }).catch(() => {});
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'sync' || !changes.language) return;
      applyLanguageState(isZhSetting(changes.language.newValue));
    });
  } catch {
    // ignore
  }
}
// ---------------------------------------------------------------------------
// Sub-frame chrome shim (for injected provider content scripts)
// ---------------------------------------------------------------------------
function installFrameChrome() {
  const storage = {
    local: makeStorageArea('local', createEvent()),
    sync: makeStorageArea('sync', createEvent()),
    session: makeStorageArea('session', createEvent()),
    onChanged: createEvent()
  };

  const runtime = {
    id: RUNTIME_ID,
    lastError: undefined,
    getURL(resourcePath) {
      const clean = String(resourcePath || '').replace(/^\/+/, '');
      return `${EXT_ORIGIN}/${clean}`;
    },
    getManifest() {
      return JSON.parse(JSON.stringify(MANIFEST));
    },
    sendMessage(message, callback) {
      if (typeof callback === 'function') callback(undefined);
      return Promise.resolve(undefined);
    },
    onMessage: createEvent()
  };

  const shim = {
    runtime,
    storage,
    i18n: {
      getUILanguage: () => navigator.language || 'zh-CN',
      getMessage: (key, subs) => i18nGetMessage(key, subs)
    }
  };

  Object.defineProperty(globalThis, '__pzFrameChrome', {
    value: shim,
    enumerable: false,
    configurable: false,
    writable: false
  });
}

// ---------------------------------------------------------------------------
// Native top-level panel shim (Qwen CN WebContentsView)
// ---------------------------------------------------------------------------
function hideElectronTracesInNativePanel() {
  // Preload already cached every reference it needs; remove Node/Electron
  // globals from the provider page's global object so risk control does not
  // see window.process / window.require.
  try {
    for (const key of ['require', 'module', 'exports', '__dirname', '__filename', 'global']) {
      try {
        delete globalThis[key];
      } catch {
        // ignore
      }
    }
    try {
      Object.defineProperty(globalThis, 'process', {
        value: undefined,
        configurable: true,
        enumerable: false,
        writable: true
      });
    } catch {
      // ignore
    }
  } catch {
    // ignore
  }
}

function installNativePanelFrameChrome() {
  installFrameChrome();
  const { panelId, providerId } = nativePanelInfo;

  // Marker read by the injected provider content script: the page is a real
  // top-level document (window.parent === window) hosted by the native panel
  // container, so it must still report to / accept commands from the host.
  try {
    Object.defineProperty(globalThis, '__ikunNativePanel', {
      value: Object.freeze({
        nativePanel: true,
        panelId,
        providerId
      }),
      enumerable: false,
      configurable: false,
      writable: false
    });
  } catch {
    // ignore
  }

  const postToHost = (message) => {
    try {
      ipcRenderer.send('ikun-native-view-message', { panelId, data: message });
    } catch {
      // ignore
    }
  };

  try {
    Object.defineProperty(window, '__ikunNativePostToHost', {
      value: postToHost,
      enumerable: false,
      configurable: false,
      writable: false
    });
  } catch {
    // ignore
  }

  // Native top-level views (Qwen / Copilot) can request real browser input
  // from the main process, which is treated as trusted by anti-bot checks.
  try {
    Object.defineProperty(window, '__ikunNativeInput', {
      value: Object.freeze({
        insertText: (text) => ipcRenderer.invoke('native-view:insert-text', panelId, text),
        pressEnter: () => ipcRenderer.invoke('native-view:press-enter', panelId),
        clickAt: (x, y) => ipcRenderer.invoke('native-view:click-at', panelId, x, y)
      }),
      enumerable: false,
      configurable: false,
      writable: false
    });
  } catch {
    // ignore
  }

  // Fallback for content-script code paths that still call
  // window.parent.postMessage(message, EXTENSION_ORIGIN) (window.parent is
  // this same window in a top-level document, so DOM postMessage would drop
  // it on the origin mismatch). Only intercept extension-targeted messages so
  // the provider page's own postMessage usage is untouched.
  try {
    const nativePostMessage = window.postMessage.bind(window);
    window.postMessage = function patchedNativePanelPostMessage(message, targetOrigin, transfer) {
      try {
        if (message && typeof message === 'object' && typeof message.type === 'string') {
          const isExtensionTarget = targetOrigin === EXT_ORIGIN;
          const isIkunWildcard = targetOrigin === '*' && message.type.startsWith('IKUNCHAT_');
          if (isExtensionTarget || isIkunWildcard) {
            postToHost(message);
            return;
          }
        }
      } catch {
        // fall through to native behavior
      }
      return nativePostMessage(message, targetOrigin, transfer);
    };
  } catch {
    // ignore
  }

  // Host -> view: dispatch a MessageEvent shaped like the iframe host's
  // postMessage (origin = extension origin, source = window.parent = window).
  ipcRenderer.on('ikun-native-host-message', (_event, message) => {
    try {
      window.dispatchEvent(new MessageEvent('message', {
        data: message,
        origin: EXT_ORIGIN,
        source: window
      }));
    } catch (err) {
      console.warn('[native-panel] failed to dispatch host message', err);
    }
  });

  hideElectronTracesInNativePanel();
}

const isTopFrame = (() => {
  try {
    return window.top === window;
  } catch {
    return false;
  }
})();

if (isTopFrame) {
  if (isNativePanel) {
    installNativePanelFrameChrome();
  } else {
    installMainChrome();
    installZhLocalization();
  }
} else {
  installFrameChrome();
}