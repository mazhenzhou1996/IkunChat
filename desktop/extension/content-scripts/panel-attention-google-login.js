// Reports login / 401 error state when a panel's top-level iframe lands on
// accounts.google.com (Gemini / Google redirect unauthenticated sessions to
// ServiceLogin, where Google shows a 401 error page inside an iframe).
(function () {
  'use strict';

  if (window.__ikunGoogleLoginAlertLoaded) return;
  window.__ikunGoogleLoginAlertLoaded = true;

  // Only report from the panel's direct iframe, never nested child frames.
  if (window.parent === window || window.parent !== window.top) return;

  const CONTEXT = 'multi-panel-provider-status';
  const TYPE = 'IKUNCHAT_PROVIDER_ALERT_STATE';
  const EXT_ORIGIN = (window.location.ancestorOrigins && window.location.ancestorOrigins[0]) || 'panelize://ext';
  let lastKey = '';
  let timer = null;
  let forcedLogin = false;
  let loginBadgeMode = '';

  const LOGIN_BADGE_ID = 'ikun-login-sync-banner';
  const LOGIN_LOCK_ID = 'ikun-login-sync-lock';
  const loginLock = { active: false, rootX: 0, rootY: 0, savedScroll: new Map(), prevHtmlOverflow: '', prevBodyOverflow: '', listeners: null };
  function isInLoginBadge(target) {
    try {
      if (target && typeof target.closest === 'function') return Boolean(target.closest('#' + LOGIN_BADGE_ID));
    } catch (_) {}
    return false;
  }
  function blockLoginEvent(ev) {
    if (isInLoginBadge(ev.target)) return;
    ev.preventDefault();
    ev.stopPropagation();
    if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
  }
  function restoreLoginScroll(ev) {
    if (isInLoginBadge(ev.target)) return;
    const se = document.scrollingElement || document.documentElement;
    if (ev.target === document || ev.target === document.documentElement || ev.target === document.body || ev.target === se || ev.target === window) {
      try { window.scrollTo(loginLock.rootX, loginLock.rootY); } catch (_) {}
      if (se) { try { se.scrollTop = loginLock.rootY; se.scrollLeft = loginLock.rootX; } catch (_) {} }
      return;
    }
    const saved = loginLock.savedScroll.get(ev.target);
    if (saved) { try { ev.target.scrollTop = saved.top; ev.target.scrollLeft = saved.left; } catch (_) {} }
  }
  function lockLoginPage() {
    if (loginLock.active) return;
    loginLock.active = true;
    loginLock.rootX = window.scrollX || 0;
    loginLock.rootY = window.scrollY || 0;
    loginLock.prevHtmlOverflow = document.documentElement.style.overflow;
    loginLock.prevBodyOverflow = document.body ? document.body.style.overflow : '';
    document.documentElement.style.setProperty('overflow', 'hidden', 'important');
    if (document.body) document.body.style.setProperty('overflow', 'hidden', 'important');
    loginLock.savedScroll = new Map();
    try {
      document.querySelectorAll('*').forEach((el) => {
        if (el.scrollTop || el.scrollLeft) loginLock.savedScroll.set(el, { top: el.scrollTop, left: el.scrollLeft });
      });
    } catch (_) {}
    try {
      if (document.activeElement && !isInLoginBadge(document.activeElement) && typeof document.activeElement.blur === 'function') document.activeElement.blur();
    } catch (_) {}
    const lock = document.createElement('div');
    lock.id = LOGIN_LOCK_ID;
    lock.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:transparent;pointer-events:auto;cursor:not-allowed;';
    (document.body || document.documentElement).appendChild(lock);
    loginLock.listeners = {
      click: blockLoginEvent, dblclick: blockLoginEvent, auxclick: blockLoginEvent, contextmenu: blockLoginEvent,
      mousedown: blockLoginEvent, mouseup: blockLoginEvent, pointerdown: blockLoginEvent, pointerup: blockLoginEvent,
      touchstart: blockLoginEvent, touchmove: blockLoginEvent, wheel: blockLoginEvent,
      keydown: blockLoginEvent, keypress: blockLoginEvent, keyup: blockLoginEvent,
      input: blockLoginEvent, beforeinput: blockLoginEvent, submit: blockLoginEvent
    };
    Object.entries(loginLock.listeners).forEach(([type, fn]) => {
      try { window.addEventListener(type, fn, { capture: true, passive: false }); } catch (_) {}
    });
    window.addEventListener('scroll', restoreLoginScroll, true);
  }
  function unlockLoginPage() {
    if (!loginLock.active) return;
    loginLock.active = false;
    const lockEl = document.getElementById(LOGIN_LOCK_ID);
    if (lockEl) lockEl.remove();
    if (loginLock.listeners) {
      Object.entries(loginLock.listeners).forEach(([type, fn]) => {
        try { window.removeEventListener(type, fn, { capture: true }); } catch (_) {}
      });
      loginLock.listeners = null;
    }
    try { window.removeEventListener('scroll', restoreLoginScroll, true); } catch (_) {}
    try { document.documentElement.style.overflow = loginLock.prevHtmlOverflow || ''; } catch (_) {}
    try { if (document.body) document.body.style.overflow = loginLock.prevBodyOverflow || ''; } catch (_) {}
  }
  function syncLoginIndicator(show, forceLogin) {
    // 登录/同步提示弹窗已关闭：不再展示遮罩，也不锁定页面操作。
    try { document.getElementById(LOGIN_BADGE_ID)?.remove(); } catch (_) {}
    loginBadgeMode = '';
    try { unlockLoginPage(); } catch (_) {}
    return;
    const mode = show ? (forceLogin ? 'login' : 'confirm') : '';
    const existing = document.getElementById(LOGIN_BADGE_ID);
    if (!show) {
      if (existing) existing.remove();
      loginBadgeMode = '';
      try { unlockLoginPage(); } catch (_) {}
      return;
    }
    if (existing && loginBadgeMode === mode) {
      try { lockLoginPage(); } catch (_) {}
      return;
    }
    if (existing) {
      existing.remove();
      loginBadgeMode = '';
      try { unlockLoginPage(); } catch (_) {}
    }
    if (!document.body) return;
    const btnLabel = forceLogin ? '登录' : '确定';
    const syncIconSvg = forceLogin ? '' : '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style="width:20px;height:20px;fill:currentColor;display:block;flex:0 0 auto;"><path d="M7.5 2.5L2 9.5L6.5 8.6V21H8.5V2.5Z"></path><path d="M16.5 21.5L22 14.5L17.5 15.4V3H15.5V21.5Z"></path></svg>';
    const btnStyle = forceLogin
      ? 'pointer-events:auto;cursor:pointer;border:none;outline:none;border-radius:999px;background:#dc2626;color:#ffffff;font-size:20px;font-weight:500;padding:7px 40px;font-family:\'Microsoft YaHei\',system-ui,sans-serif;letter-spacing:1.4px;box-shadow:0 4px 12px rgba(220,38,38,0.25);'
      : 'pointer-events:auto;cursor:pointer;border:none;outline:none;border-radius:999px;background:#dc2626;color:#ffffff;font-size:20px;font-weight:500;padding:7px 34px;font-family:\'Microsoft YaHei\',system-ui,sans-serif;letter-spacing:1.4px;box-shadow:0 4px 12px rgba(220,38,38,0.25);display:inline-flex;align-items:center;justify-content:center;gap:8px;';
    const badge = document.createElement('div');
    badge.id = LOGIN_BADGE_ID;
    badge.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;display:flex;flex-direction:column;align-items:center;gap:17px;padding:23px 37px 22px;background:rgba(255,255,255,0.97);border:3px solid #dc2626;border-radius:20px;box-shadow:0 12px 37px rgba(220,38,38,0.18);pointer-events:none;user-select:none;';
    badge.innerHTML = '<div style="display:flex;align-items:center;gap:16px;"><div style="width:49px;height:49px;border-radius:50%;background:#dc2626;color:#ffffff;font-size:32px;font-weight:700;line-height:49px;text-align:center;font-family:Arial,sans-serif;">!</div><div style="font-size:29px;font-weight:500;color:#dc2626;letter-spacing:0.7px;font-family:\'Microsoft YaHei\',system-ui,sans-serif;white-space:nowrap;">请同步登录信息</div></div><button type="button" id="ikun-login-sync-open-btn" style="' + btnStyle + '">' + syncIconSvg + '<span>' + btnLabel + '</span></button>';
    badge.querySelector('#ikun-login-sync-open-btn')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      try {
        window.parent.postMessage({
          context: CONTEXT,
          type: forceLogin ? 'IKUNCHAT_OPEN_PROVIDER_LOGIN_IN_CHROME' : 'IKUNCHAT_SYNC_PROVIDER_LOGIN'
        }, EXT_ORIGIN);
      } catch (_) {}
    }, true);
    document.body.appendChild(badge);
    loginBadgeMode = mode;
    try { lockLoginPage(); } catch (_) {}
  }

  window.addEventListener('message', (event) => {
    const data = event && event.data;
    if (!data || typeof data !== 'object') return;
    if (event.origin !== EXT_ORIGIN) return;
    if (data.context !== 'multi-panel') return;
    if (data.type === 'IKUNCHAT_FORCE_LOGIN_BANNER') {
      forcedLogin = Boolean(data.show);
      evaluate();
      return;
    }
    if (data.type === 'IKUNCHAT_REFRESH_LOGIN_STATE') {
      lastKey = '';
      evaluate();
    }
  });

  function evaluate() {
    timer = null;
    const onServiceLogin = /accounts\.google\.com$/.test(location.hostname)
      && /ServiceLogin|signin/i.test(location.pathname || '');
    const bodyText = (document.body && document.body.innerText ? document.body.innerText : '').replace(/\s+/g, ' ').trim();
    const hasErrorPage = bodyText.length < 900 && /401\. 出现了错误|401 Unauthorized/i.test(bodyText);
    // Google AI Mode (www.google.com/search?udm=50) stays on google.com when
    // signed out and only shows a "登录 / Sign in" link pointing at accounts.google.com.
    const onGoogleSearch = /(^|\.)google\.(com|com\.hk|co\.jp)$/i.test(location.hostname)
      && /\/search\/?$/.test(location.pathname || '');
    let hasSignInLink = false;
    if (onGoogleSearch) {
      try {
        const links = document.querySelectorAll('a[href], button[href]');
        for (const el of links) {
          const href = String(el.getAttribute('href') || '');
          if (!/accounts\.google\.com\/(ServiceLogin|signin|v3\/signin)/i.test(href)) continue;
          const text = String(el.textContent || '').trim();
          if (/^(登录|登入|Sign in|Sign-in|Log in)$/i.test(text)) { hasSignInLink = true; break; }
        }
      } catch (_) {}
    }
    const login = onServiceLogin || hasErrorPage || hasSignInLink;
    const pageError = hasErrorPage;
    const showBanner = login || forcedLogin;
    try { syncLoginIndicator(showBanner, forcedLogin); } catch (_) {}
    const key = `${login}:${pageError}`;
    if (key === lastKey) return;
    lastKey = key;
    try {
      window.parent.postMessage({
        context: CONTEXT,
        type: TYPE,
        fromGoogleAccountsPage: true,
        login,
        pageError
      }, EXT_ORIGIN);
    } catch (_) {
      // ignore postMessage errors
    }
  }

  function schedule() {
    if (timer === null) timer = setTimeout(evaluate, 800);
  }

  window.addEventListener('load', schedule, { once: true });
  document.addEventListener('visibilitychange', schedule);
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true
  });
  setInterval(evaluate, 5000);
  evaluate();
})();
