// Ensure timeout-less requestIdleCallback() calls inside an embedded Gemini iframe
// have a bounded fallback timeout so Gemini's zero-state send pipeline
// (preprocessRequestEffectObs -> _.TI -> _.QI -> QAUDu) cannot starve when sibling
// panels in Multi-Panel actively render frames.
(() => {
  'use strict';

  const SHIM_GUARD_KEY = Symbol.for('ikunchat.geminiIframeIdleShimInstalled');
  // 250ms was too coarse: Gemini's send/stream pipeline chains idle callbacks,
  // so under heavy sibling panels each stage waited the full timeout and made
  // replies feel much slower than Gemini in a normal browser tab.
  const DEFAULT_IDLE_TIMEOUT_MS = 32;

  let isTopFrame = false;
  try {
    isTopFrame = window.top === window;
  } catch {
    // Cross-origin frame access error still indicates we are in a subframe.
    isTopFrame = false;
  }

  if (isTopFrame) {
    return;
  }

  if (window[SHIM_GUARD_KEY]) {
    return;
  }

  if (typeof window.requestIdleCallback !== 'function') {
    return;
  }

  const nativeRequestIdleCallback = window.requestIdleCallback.bind(window);

  window.requestIdleCallback = function ikunchatBoundedRequestIdleCallback(callback, options) {
    if (
      options &&
      typeof options === 'object' &&
      typeof options.timeout === 'number' &&
      Number.isFinite(options.timeout) &&
      options.timeout > 0
    ) {
      return nativeRequestIdleCallback(callback, options);
    }

    const boundedOptions = options && typeof options === 'object'
      ? { ...options, timeout: DEFAULT_IDLE_TIMEOUT_MS }
      : { timeout: DEFAULT_IDLE_TIMEOUT_MS };

    return nativeRequestIdleCallback(callback, boundedOptions);
  };

  Object.defineProperty(window, SHIM_GUARD_KEY, {
    value: true,
    configurable: true,
    enumerable: false,
    writable: false
  });
})();
