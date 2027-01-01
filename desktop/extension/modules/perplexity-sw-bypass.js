/**
 * Perplexity embeds fix: Service Worker framing refusal + cross-site cookies.
 *
 * Root causes (no cookies are deleted, no new permissions):
 * 1. Perplexity's Service Worker intercepts navigation requests and answers
 *    from CacheStorage (e.g. a cached Cloudflare 403 page carrying
 *    `X-Frame-Options` / CSP `frame-ancestors`). Chrome DNR modifyHeaders
 *    cannot rewrite headers produced by a Service Worker, so the iframe is
 *    refused. Fix: (a) time-bounded cleanup inside a Perplexity document
 *    unregisters the SW and deletes framing-refusal cache entries; (b) a
 *    session DNR rule blocks `service-worker.js` fetches only in Multi-Panel
 *    tabs, so a new SW cannot take over the iframe navigation again while
 *    standalone Perplexity tabs keep their normal Service Worker.
 * 2. Inside the chrome-extension:// iframe Perplexity is cross-site, so its
 *    `SameSite=Lax` session cookies are not sent, and Cloudflare keeps showing
 *    a verification loop. Fix: a session DNR rule mirrors Lax/Strict cookies
 *    onto `sub_frame` requests of the Perplexity iframe in Multi-Panel tabs
 *    only (tabIds).
 *
 * All async steps are bounded by timeouts so a misbehaving Service Worker can
 * never block the Multi-Panel iframe from receiving its `src`.
 */

import { STATIC_FRAME_RULESET_ID } from './frame-header-rules.js';

export const PERPLEXITY_PROVIDER_ID = 'perplexity';
export const PERPLEXITY_SW_SYNC_ACTION = 'syncPerplexityServiceWorkerBypass';
export const PERPLEXITY_SW_ORIGIN = 'https://www.perplexity.ai';

// Session rules: 2801..2802 block SW re-registration inside Multi-Panel tabs,
// 2005 mirrors SameSite=Lax/Strict cookies onto the Perplexity iframe.
export const PERPLEXITY_SW_BLOCK_RULE_IDS = Object.freeze([2801, 2802]);
export const PERPLEXITY_COOKIE_RULE_ID = 2005;

// Exact IDs left behind by manual troubleshooting (removed, never re-created).
const LEGACY_DEBUG_RULE_IDS = Object.freeze([
  4001, 4002, 5001, 6001, 6002, 9901, 9902
]);

const SW_CLEANUP_THROTTLE_MS = 60000;
const SW_SCRIPT_REGEX = '^https://(www\\.)?perplexity\\.ai/service-worker\\.js';
const PERPLEXITY_ORIGINS = Object.freeze([
  'https://www.perplexity.ai',
  'https://perplexity.ai'
]);

export function isPerplexityHostname(hostname) {
  if (typeof hostname !== 'string') return false;
  const normalized = hostname.toLowerCase();
  return normalized === 'perplexity.ai' || normalized.endsWith('.perplexity.ai');
}

export function isPerplexityCookieDomain(domain) {
  if (typeof domain !== 'string' || domain.length === 0) return false;
  return isPerplexityHostname(domain.startsWith('.') ? domain.slice(1) : domain);
}

function isForwardedPerplexityCookie(cookie) {
  return Boolean(
    cookie &&
    typeof cookie.name === 'string' &&
    cookie.name.length > 0 &&
    typeof cookie.value === 'string' &&
    cookie.sameSite !== 'no_restriction' &&
    !cookie.partitionKey
  );
}

export function isPerplexityCookieChange(changeInfo) {
  return isPerplexityCookieDomain(changeInfo?.cookie?.domain);
}

export function formatPerplexityCookieHeader(cookies) {
  if (!Array.isArray(cookies)) return '';
  const seen = new Set();
  const pairs = [];
  for (const cookie of cookies) {
    if (!isForwardedPerplexityCookie(cookie)) continue;
    if (seen.has(cookie.name)) continue;
    seen.add(cookie.name);
    pairs.push(`${cookie.name}=${cookie.value}`);
  }
  return pairs.join('; ');
}

/** Blocks `service-worker.js` fetches only inside the given Multi-Panel tabs. */
export function createPerplexitySwBlockRules(tabIds) {
  if (!Array.isArray(tabIds) || tabIds.length === 0) return [];
  const scoped = [...tabIds].sort((a, b) => a - b);
  return [
    {
      id: PERPLEXITY_SW_BLOCK_RULE_IDS[0],
      priority: 10,
      action: { type: 'block' },
      condition: { regexFilter: SW_SCRIPT_REGEX, resourceTypes: ['script'], tabIds: scoped }
    },
    {
      id: PERPLEXITY_SW_BLOCK_RULE_IDS[1],
      priority: 10,
      action: { type: 'block' },
      condition: { regexFilter: SW_SCRIPT_REGEX, resourceTypes: ['other', 'xmlhttprequest'], tabIds: scoped }
    }
  ];
}

// Resource types that can carry Perplexity SameSite=Lax/Strict cookies inside
// the cross-site iframe. main_frame is excluded so navigating a tab to
// Perplexity never receives duplicated cookies.
const PERPLEXITY_COOKIE_RESOURCE_TYPES = Object.freeze([
  'sub_frame',
  'xmlhttprequest',
  'other',
  'script',
  'stylesheet',
  'image',
  'font',
  'media',
  'ping',
  'websocket'
]);

/**
 * Mirrors Lax/Strict cookies onto Perplexity requests inside Multi-Panel tabs
 * only. Inside the chrome-extension:// iframe every request is cross-site, so
 * Chrome omits SameSite=Lax/Strict cookies for the frame navigation AND for
 * the page's own XHR/fetch. SameSite=None cookies are already sent and are
 * excluded from the header to avoid duplicates.
 */
export function createPerplexityCookieRule(cookieHeader, tabIds) {
  if (!cookieHeader || !Array.isArray(tabIds) || tabIds.length === 0) return null;
  return {
    id: PERPLEXITY_COOKIE_RULE_ID,
    priority: 5,
    action: {
      type: 'modifyHeaders',
      requestHeaders: [{ header: 'Cookie', operation: 'append', value: cookieHeader }]
    },
    condition: {
      // The iframe navigation is initiated by the chrome-extension page, so
      // initiatorDomains must NOT restrict to perplexity.ai here. tabIds scopes
      // the rule to Multi-Panel tabs only.
      requestDomains: ['perplexity.ai'],
      resourceTypes: [...PERPLEXITY_COOKIE_RESOURCE_TYPES],
      tabIds: [...tabIds].sort((a, b) => a - b)
    }
  };
}

export function isMultiPanelUrl(url) {
  if (typeof url !== 'string' || typeof chrome === 'undefined' || !chrome.runtime?.getURL) return false;
  try {
    const u = new URL(url);
    const expected = new URL(chrome.runtime.getURL('multi-panel/multi-panel.html'));
    return u.protocol === expected.protocol && u.host === expected.host && u.pathname === expected.pathname;
  } catch {
    return false;
  }
}

export function isMultiPanelSender(sender) {
  return Boolean(
    sender &&
    typeof chrome !== 'undefined' &&
    sender.id === chrome.runtime?.id &&
    sender.frameId === 0 &&
    Number.isInteger(sender.tab?.id) &&
    isMultiPanelUrl(sender.url)
  );
}

/** True when a tab URL is a Perplexity web page (used to limit wake-ups). */
export function isPerplexityUrl(url) {
  if (typeof url !== 'string' || url.length === 0) return false;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' && isPerplexityHostname(u.hostname);
  } catch {
    return false;
  }
}

/** True for URLs relevant to the Perplexity embed fix. */
export function isPerplexityRelevantTabUrl(url) {
  return isMultiPanelUrl(url) || isPerplexityUrl(url);
}

async function getMultiPanelTabIds() {
  if (typeof chrome === 'undefined' || typeof chrome.runtime?.getContexts !== 'function') return [];
  const contexts = await chrome.runtime.getContexts({ contextTypes: ['TAB'] });
  return (contexts || [])
    .filter((c) => c?.frameId === 0 && isMultiPanelUrl(c.documentUrl) && Number.isInteger(c.tabId))
    .map((c) => c.tabId);
}

function raceTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve('__timeout__'), ms))
  ]);
}

async function ensureStaticHeaderRulesetEnabled() {
  const dnr = chrome?.declarativeNetRequest;
  if (!dnr?.getEnabledRulesets || !dnr?.updateEnabledRulesets) return;
  const enabled = await dnr.getEnabledRulesets();
  if (!enabled.includes(STATIC_FRAME_RULESET_ID)) {
    await dnr.updateEnabledRulesets({ enableRulesetIds: [STATIC_FRAME_RULESET_ID] });
  }
}

/** Removes any stale debug rules (dynamic + session) left by troubleshooting. */
async function removeLegacyDebugRules() {
  const dnr = chrome.declarativeNetRequest;
  if (dnr.getDynamicRules && dnr.updateDynamicRules) {
    const dyn = await dnr.getDynamicRules();
    const ids = dyn.map(({ id }) => id).filter((id) => LEGACY_DEBUG_RULE_IDS.includes(id));
    if (ids.length > 0) await dnr.updateDynamicRules({ removeRuleIds: ids });
  }
  if (dnr.getSessionRules && dnr.updateSessionRules) {
    const ses = await dnr.getSessionRules();
    const ids = ses.map(({ id }) => id).filter((id) => LEGACY_DEBUG_RULE_IDS.includes(id));
    if (ids.length > 0) await dnr.updateSessionRules({ removeRuleIds: ids });
  }
}

/** Replaces our session rules (block + cookie) with the desired set. */
async function applySessionRules({ cookieHeader, tabIds, blockEnabled }) {
  const dnr = chrome.declarativeNetRequest;
  if (!dnr?.getSessionRules || !dnr?.updateSessionRules) return false;
  const desired = [
    ...(blockEnabled ? createPerplexitySwBlockRules(tabIds) : []),
    ...(createPerplexityCookieRule(cookieHeader, tabIds) ? [createPerplexityCookieRule(cookieHeader, tabIds)] : [])
  ];
  const installed = await dnr.getSessionRules();
  const managedIds = [PERPLEXITY_SW_BLOCK_RULE_IDS[0], PERPLEXITY_SW_BLOCK_RULE_IDS[1], PERPLEXITY_COOKIE_RULE_ID];
  const installedManaged = installed.filter((r) => managedIds.includes(r.id));
  const same = installedManaged.length === desired.length &&
    desired.every((rule) => {
      const cur = installedManaged.find((r) => r.id === rule.id);
      return cur && JSON.stringify(cur) === JSON.stringify(rule);
    });
  if (!same) {
    await dnr.updateSessionRules({ removeRuleIds: managedIds, addRules: desired });
  }
  return true;
}

/** Self-contained (injected) page function: bounded to a few seconds. */
function perplexityPageCleanup() {
  return (async () => {
    const out = { unregistered: 0, deletedCacheEntries: 0 };
    const limit = (p, ms) => Promise.race([
      Promise.resolve(p).catch(() => null),
      new Promise((r) => setTimeout(() => r('__timeout__'), ms))
    ]);
    try {
      const regs = await limit(navigator.serviceWorker?.getRegistrations?.(), 1200);
      if (Array.isArray(regs)) {
        for (const reg of regs) {
          const ok = await limit(reg?.unregister?.(), 1200);
          if (ok === true) out.unregistered += 1;
        }
      }
    } catch {}
    try {
      const names = await limit(caches.keys(), 600);
      if (Array.isArray(names)) {
        let checked = 0;
        for (const name of names.slice(0, 8)) {
          const cache = await limit(caches.open(name), 600);
          if (!cache) continue;
          const requests = await limit(cache.keys(), 600);
          if (!Array.isArray(requests)) continue;
          for (const req of requests.slice(0, 80)) {
            if (checked >= 320) break;
            checked += 1;
            const url = typeof req === 'string' ? req : (req && req.url) || '';
            if (/\.(js|mjs|css|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|mp4|map|txt)(\?|#|$)/i.test(url)) continue;
            const res = await limit(cache.match(req), 400);
            if (!res || !res.headers) continue;
            const xfo = res.headers.get('x-frame-options') || '';
            const csp = res.headers.get('content-security-policy') || '';
            if (xfo || /frame-ancestors/i.test(csp)) {
              const ok = await limit(cache.delete(req), 400);
              if (ok) out.deletedCacheEntries += 1;
            }
          }
        }
      }
    } catch {}
    return out;
  })();
}

async function cleanupInTab(tabId) {
  const results = await chrome.scripting.executeScript({
    target: { tabId, allFrames: false },
    world: 'MAIN',
    func: perplexityPageCleanup
  });
  return results?.[0]?.result || { unregistered: 0, deletedCacheEntries: 0 };
}

let lastSwCleanupAt = 0;

async function cleanupPerplexityServiceWorkers({ force = false } = {}) {
  if (!force && Date.now() - lastSwCleanupAt < SW_CLEANUP_THROTTLE_MS) {
    return { skippedRecent: true, unregistered: 0, deletedCacheEntries: 0 };
  }
  lastSwCleanupAt = Date.now();

  const totals = {
    skippedRecent: false,
    unregistered: 0,
    deletedCacheEntries: 0,
    browsingDataCleared: false
  };

  // Profile-wide origin cleanup: unregisters Perplexity's Service Worker and
  // removes its CacheStorage/HTTP cache without touching cookies or logins.
  // This works even when no standalone Perplexity tab is open (the previous
  // tab-only cleanup silently did nothing in that case, letting the cached
  // CSP response block the iframe again after a Chrome restart).
  if (chrome.browsingData?.remove) {
    try {
      const cleared = await raceTimeout(
        chrome.browsingData.remove(
          { origins: [...PERPLEXITY_ORIGINS] },
          { serviceWorkers: true, cacheStorage: true, cache: true }
        ),
        3000
      );
      if (cleared !== '__timeout__') {
        totals.browsingDataCleared = true;
        totals.unregistered = 1;
        return totals;
      }
    } catch (error) {
      console.warn('[Perplexity] browsingData cleanup failed, falling back to tab cleanup:', error);
    }
  }

  let tabs = [];
  try {
    tabs = await chrome.tabs.query({ url: ['https://www.perplexity.ai/*', 'https://perplexity.ai/*'] });
  } catch {
    tabs = [];
  }
  for (const tab of (tabs || []).slice(0, 4)) {
    if (!Number.isInteger(tab?.id)) continue;
    try {
      const r = await raceTimeout(cleanupInTab(tab.id), 4500);
      if (r && r !== '__timeout__') {
        totals.unregistered += r.unregistered || 0;
        totals.deletedCacheEntries += r.deletedCacheEntries || 0;
      }
    } catch {
      // Tab may be on chrome-error or not scriptable.
    }
  }
  return totals;
}

let syncTail = Promise.resolve();
let syncPromise = null;

/**
 * Serialized reconcile:
 * static header ruleset -> remove legacy rules -> cleanup SW (unblocked) ->
 * apply session rules (cookie mirror + SW block scoped to Multi-Panel tabs).
 */
export function reconcilePerplexityServiceWorkerBypass({
  forceCleanup = false,
  extraTabIds = []
} = {}) {
  if (syncPromise) return syncPromise;
  syncPromise = syncTail.then(async () => {
    try {
      await raceTimeout(ensureStaticHeaderRulesetEnabled(), 2000);
      await raceTimeout(removeLegacyDebugRules(), 2000);
    } catch (error) {
      console.warn('[Perplexity] rule setup failed:', error);
      return { success: false, error: error?.message || String(error) };
    }

    // Unblock SW script first: blocking while a registration exists makes
    // registration.unregister() in the page hang (observed in Chrome 159).
    let tabIds = [];
    try {
      const discovered = await getMultiPanelTabIds();
      tabIds = [...new Set([
        ...(Array.isArray(discovered) ? discovered : []),
        ...(Array.isArray(extraTabIds) ? extraTabIds : [])
      ].filter((id) => Number.isInteger(id)))];
      await raceTimeout(applySessionRules({ cookieHeader: '', tabIds, blockEnabled: false }), 2000);
    } catch (error) {
      console.warn('[Perplexity] session rule reset failed:', error);
    }

    let swCleanup = { skippedRecent: true, unregistered: 0, deletedCacheEntries: 0 };
    try {
      swCleanup = await cleanupPerplexityServiceWorkers({ force: forceCleanup });
    } catch (error) {
      console.warn('[Perplexity] SW cleanup failed:', error);
    }

    let sessionRulesApplied = false;
    try {
      const cookies = chrome.cookies?.getAll
        ? await raceTimeout(chrome.cookies.getAll({ domain: 'perplexity.ai' }), 1500)
        : [];
      const cookieHeader = formatPerplexityCookieHeader(Array.isArray(cookies) ? cookies : []);
      sessionRulesApplied = (await raceTimeout(
        applySessionRules({ cookieHeader, tabIds, blockEnabled: true }),
        2000
      )) === true;
    } catch (error) {
      console.warn('[Perplexity] session rule apply failed:', error);
    }

    return {
      success: true,
      sessionRulesApplied,
      tabIds,
      swCleanup
    };
  }).catch((error) => ({
    success: false,
    error: error?.message || String(error)
  })).finally(() => {
    syncPromise = null;
  });
  syncTail = syncPromise.catch(() => {});
  return syncPromise;
}

/**
 * Multi-Panel convenience request to sync rules and prepare SW cleanup.
 * Bounded by a short timeout so the iframe always gets its `src`.
 */
export async function requestPerplexityBypassSync({ forceCleanup = false } = {}) {
  if (typeof chrome === 'undefined' || !chrome.runtime?.sendMessage) {
    return { success: false };
  }
  try {
    const response = await raceTimeout(
      chrome.runtime.sendMessage({ action: PERPLEXITY_SW_SYNC_ACTION, forceCleanup }),
      6000
    );
    if (response && typeof response === 'object') return response;
  } catch {
    // Background may be starting; session rules reconcile on next event.
  }
  return { success: false };
}

/**
 * Lightweight Perplexity navigation gate for Multi-Panel.
 */
export function createPerplexityEmbedRecovery({
  isPanelStillValid = () => true,
  reloadPanel = () => {},
  prepareBypass = (opts) => requestPerplexityBypassSync(opts),
  prepareTimeoutMs = 1400
} = {}) {
  let lastPrepareAt = 0;
  let lastPreparePromise = null;
  const recoveredNavKeys = new Set();
  let navSeq = 0;

  function ensurePrepared({ force = false } = {}) {
    if (!force && lastPreparePromise && Date.now() - lastPrepareAt < 15000) {
      return lastPreparePromise;
    }
    lastPrepareAt = Date.now();
    lastPreparePromise = Promise.resolve(prepareBypass({ forceCleanup: true }))
      .catch(() => ({ success: false }));
    return lastPreparePromise;
  }

  function notifyNavigationStart(panel, targetUrl) {
    navSeq += 1;
    return { navId: navSeq, panelId: panel?.id, targetUrl };
  }

  function isNavTokenCurrent(token) {
    return Boolean(token) && token.navId === navSeq && isPanelStillValid(token.panelId);
  }

  /** Never blocks the navigation longer than prepareTimeoutMs. */
  async function prepareForNavigation(_token, force = false) {
    await raceTimeout(ensurePrepared({ force }), prepareTimeoutMs);
  }

  function shouldAttemptRecovery(panel, url) {
    if (!panel?.id) return false;
    const key = `${panel.id}|${url || ''}`;
    if (recoveredNavKeys.has(key)) return false;
    recoveredNavKeys.add(key);
    return true;
  }

  async function recoverOnce(panel, url) {
    if (!shouldAttemptRecovery(panel, url)) return false;
    await raceTimeout(ensurePrepared({ force: true }), 2500);
    if (!isPanelStillValid(panel.id)) return false;
    reloadPanel(panel, url, { isRecoveryReload: true });
    return true;
  }

  return {
    ensurePrepared,
    notifyNavigationStart,
    isNavTokenCurrent,
    prepareForNavigation,
    recoverOnce,
    resetPanel: (panelId) => {
      for (const key of Array.from(recoveredNavKeys)) {
        if (key.startsWith(`${panelId}|`)) recoveredNavKeys.delete(key);
      }
    },
    dispose: () => {
      recoveredNavKeys.clear();
      lastPreparePromise = null;
      lastPrepareAt = 0;
    }
  };
}
