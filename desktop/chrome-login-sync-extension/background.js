// IkunChat Chrome Login Sync - background service worker
const CANDIDATE_PORTS = [19537, 19538, 19539, 19540];
const ALARM_NAME = 'ikun-login-sync-poll';
const PLUGIN_VERSION = '1.1.0';

let cachedPort = null;
let eventSource = null;
let eventSourcePort = null;
let syncInFlight = false;
let reconnectTimer = null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchWithTimeout(url, options = {}, timeoutMs = 2500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal, cache: 'no-store' });
  } finally {
    clearTimeout(timer);
  }
}

async function findServerBase() {
  const ports = cachedPort ? [cachedPort, ...CANDIDATE_PORTS.filter((p) => p !== cachedPort)] : CANDIDATE_PORTS;
  for (const port of ports) {
    try {
      const res = await fetchWithTimeout(`http://127.0.0.1:${port}/status`, {}, 1800);
      if (!res.ok) continue;
      const data = await res.json();
      if (data && data.app === 'IkunChat') {
        cachedPort = port;
        return { base: `http://127.0.0.1:${port}`, status: data };
      }
    } catch (_) {
      // try next port
    }
  }
  cachedPort = null;
  return null;
}

function readLocalStorageEntries() {
  const entries = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      const value = localStorage.getItem(key);
      if (value == null) continue;
      // Skip oversized individual cache blobs to keep payload bounded
      if (value.length > 700000) continue;
      entries.push([key, value]);
    }
  } catch (_) {
    // ignore blocked storage
  }
  return entries;
}

async function readLocalStorageFromTab(tabId) {
  const results = await chrome.scripting.executeScript({
    target: { tabId },
    func: readLocalStorageEntries
  });
  const items = results && results[0] && Array.isArray(results[0].result) ? results[0].result : [];
  return items;
}

async function collectFromExistingTabs(origin) {
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    if (!tab.id || !tab.url || tab.discarded) continue;
    let tabOrigin = '';
    try { tabOrigin = new URL(tab.url).origin; } catch (_) { continue; }
    if (tabOrigin !== origin) continue;
    try {
      const items = await readLocalStorageFromTab(tab.id);
      if (items.length) return { items, source: 'open-tab' };
    } catch (_) {
      // try next candidate tab
    }
  }
  return null;
}

async function waitForTabComplete(tabId, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const t = await chrome.tabs.get(tabId);
      if (t.status === 'complete') return true;
    } catch (_) {
      return false;
    }
    await sleep(350);
  }
  return false;
}

async function collectFromTempBackgroundTab(origin) {
  let tempTabId = null;
  try {
    const tab = await chrome.tabs.create({ url: origin + '/', active: false });
    if (!tab || !tab.id) return null;
    tempTabId = tab.id;
    await waitForTabComplete(tab.id, 15000);
    await sleep(1500); // allow SPA boot scripts to hydrate localStorage tokens
    const items = await readLocalStorageFromTab(tab.id);
    return items.length ? { items, source: 'temp-tab' } : null;
  } catch (_) {
    return null;
  } finally {
    if (tempTabId !== null) {
      try { await chrome.tabs.remove(tempTabId); } catch (_) {}
    }
  }
}

async function collectOneOrigin(originUrl) {
  let origin = '';
  try { origin = new URL(originUrl).origin; } catch (_) { return null; }
  const fromTab = await collectFromExistingTabs(origin);
  const picked = fromTab || await collectFromTempBackgroundTab(origin);
  return { origin, picked };
}

async function collectLocalStorageWithReport(storageOrigins) {
  const unique = Array.from(new Set((storageOrigins || []).map((u) => String(u).trim()).filter(Boolean)));
  const bundles = [];
  const report = [];
  const concurrency = 4;
  let idx = 0;
  async function worker() {
    while (idx < unique.length) {
      const cur = unique[idx++];
      const res = await collectOneOrigin(cur);
      if (res && res.picked && res.picked.items.length) {
        bundles.push({ origin: res.origin, items: res.picked.items });
        report.push({ origin: res.origin, source: res.picked.source, count: res.picked.items.length });
      } else {
        report.push({ origin: cur, source: 'none', count: 0 });
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  return { bundles, report };
}

async function collectAndSync() {
  if (syncInFlight) return { ok: false, error: 'busy' };
  syncInFlight = true;
  try {
    const server = await findServerBase();
    if (!server) {
      return { ok: false, error: '未连接 IkunChat（请确认桌面端已打开）' };
    }

    const domainsRes = await fetchWithTimeout(`${server.base}/domains`, {}, 4000);
    const domainData = await domainsRes.json();
    const queries = Array.isArray(domainData.queries) ? domainData.queries : [];
    const cookieMap = new Map();

    await Promise.all(queries.map(async (q) => {
      try {
        const list = await chrome.cookies.getAll(q);
        for (const c of list || []) {
          const key = `${c.domain}|${c.path}|${c.name}`;
          cookieMap.set(key, c);
        }
      } catch (_) {
        // ignore per-domain errors
      }
    }));

    const { bundles: localStorageBundles, report: storageReport } = await collectLocalStorageWithReport(domainData.storageOrigins || []);
    const payload = {
      cookies: Array.from(cookieMap.values()),
      localStorage: localStorageBundles,
      storageReport,
      pluginVersion: PLUGIN_VERSION,
      extensionVersion: chrome.runtime.getManifest().version
    };

    const syncRes = await fetchWithTimeout(`${server.base}/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }, 90000);
    const syncData = await syncRes.json();

    await chrome.storage.local.set({
      lastSyncAt: Date.now(),
      lastCookieCount: syncData.cookieOk || 0,
      lastSyncSummary: syncData.summary || '',
      lastSyncError: syncData.ok ? '' : String(syncData.error || '同步失败')
    });

    return { ...syncData, cookieCount: payload.cookies.length, storageCount: localStorageBundles.length };
  } catch (err) {
    const message = String(err && err.message ? err.message : err);
    await chrome.storage.local.set({ lastSyncError: message });
    return { ok: false, error: message };
  } finally {
    syncInFlight = false;
  }
}

function disconnectEvents() {
  if (eventSource) {
    try { eventSource.close(); } catch (_) {}
    eventSource = null;
  }
  eventSourcePort = null;
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    connectEvents();
  }, 5000);
}

async function connectEvents() {
  const server = await findServerBase();
  if (!server) {
    scheduleReconnect();
    return;
  }
  if (eventSource && eventSourcePort === server.base && eventSource.readyState !== 2) {
    return;
  }
  disconnectEvents();
  try {
    const es = new EventSource(`${server.base}/events?v=${PLUGIN_VERSION}`);
    eventSource = es;
    eventSourcePort = server.base;
    es.addEventListener('sync', () => {
      collectAndSync();
    });
    es.onopen = () => {
      chrome.storage.local.set({ sseConnected: true });
    };
    es.onerror = () => {
      chrome.storage.local.set({ sseConnected: false });
      disconnectEvents();
      scheduleReconnect();
    };
  } catch (_) {
    scheduleReconnect();
  }
}

chrome.alarms.create(ALARM_NAME, { periodInMinutes: 0.5 });
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== ALARM_NAME) return;
  if (!eventSource || eventSource.readyState !== 1) {
    connectEvents();
  }
  const server = await findServerBase();
  if (server && server.status && server.status.wantSync) {
    collectAndSync();
  }
});

chrome.runtime.onInstalled.addListener(() => {
  connectEvents();
});
chrome.runtime.onStartup.addListener(() => {
  connectEvents();
});

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg && msg.type === 'SYNC_NOW') {
    collectAndSync().then((res) => sendResponse(res));
    return true;
  }
  if (msg && msg.type === 'CHECK_SERVER') {
    findServerBase().then(async (server) => {
      const local = await chrome.storage.local.get(['lastSyncAt', 'lastCookieCount', 'lastSyncSummary', 'lastSyncError']);
      sendResponse({ connected: Boolean(server), status: server ? server.status : null, local });
    });
    return true;
  }
  return false;
});

connectEvents();
