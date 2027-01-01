// Detects when a panel iframe is redirected to a Microsoft sign-in page
// (e.g. Copilot -> login.microsoftonline.com). Those pages hide themselves
// when embedded in an iframe, leaving a blank white panel. Report the state to
// the host so it can show the login-required error view and turn the panel
// capsule orange.
(function () {
  'use strict';
  if (window.__ikunMsLoginAlertLoaded) return;
  window.__ikunMsLoginAlertLoaded = true;
  // Only report from a direct child iframe of the IkunChat host page.
  if (window.parent === window || window.parent !== window.top) return;

  var host = String(location.hostname || '').toLowerCase();
  var AUTH_HOSTS = [
    'login.microsoftonline.com',
    'login.live.com',
    'login.microsoft.com',
    'account.live.com'
  ];
  var onAuthHost = AUTH_HOSTS.some(function (h) {
    return host === h || host.endsWith('.' + h);
  });
  if (!onAuthHost) return;

  var CONTEXT = 'multi-panel-provider-status';
  var TYPE = 'IKUNCHAT_PROVIDER_ALERT_STATE';
  var EXT_ORIGIN = (window.location.ancestorOrigins && window.location.ancestorOrigins[0]) || 'panelize://ext';

  function report() {
    try {
      window.parent.postMessage({
        context: CONTEXT,
        type: TYPE,
        fromMsLoginPage: true,
        authRedirect: true,
        login: true,
        pageError: false
      }, EXT_ORIGIN);
    } catch (_) {
      // ignore
    }
  }

  report();
  window.addEventListener('load', report, { once: true });
  document.addEventListener('visibilitychange', report);
  window.addEventListener('message', (event) => {
    const data = event && event.data;
    if (!data || typeof data !== 'object') return;
    if (event.origin !== EXT_ORIGIN) return;
    if (data.context !== CONTEXT || data.type !== 'IKUNCHAT_REFRESH_LOGIN_STATE') return;
    report();
  });
  setInterval(report, 5000);
})();
