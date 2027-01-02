import { installZhLocalization } from '../modules/zh-localization.js';
installZhLocalization();
/**
 * Multi-Panel AI Comparison - Main JavaScript
 *
 * This module implements the multi-panel AI comparison feature,
 * allowing users to compare responses from multiple AI providers side by side.
 */

import {
  getProviderById,
  getEnabledProviders,
  getProviderIcon,
  getTemporaryChatNormalUrl as getProviderTemporaryChatNormalUrl,
  getTemporaryChatUrl,
  isTemporaryChatSupportedProvider,
  isUrlDrivenTemporaryChatProvider,
  requiresTemporaryChatActivationRetry
} from '../modules/providers.js';
import {
  getProviderDescriptor,
  hasProviderDescriptor,
  listProviderDescriptors
} from '../modules/provider-registry.js';
import {
  createPanelSlot,
  mergeSlotsIntoProviderOrder,
  normalizeMultiPanelSlots,
  preserveForeignCustomSlots,
  resolveInitialPanelSlotsWithSource
} from '../modules/panel-slots.js';
import {
  getCustomProviderOrigin,
  isCustomProviderId,
  loadCustomProviders,
  subscribeCustomProvidersChanged
} from '../modules/custom-providers.js';
import { createCustomApiHostBridge } from '../modules/custom-api-bridge.js';
import { createCustomSwRecoveryController } from '../modules/custom-sw-recovery.js';
import { DEFAULT_PROVIDER_IDS } from '../modules/provider-defaults.js';
import { GROK_WEBSOCKET_COOKIE_SYNC_ACTION } from '../modules/grok-websocket-cookies.js';
import {
  EMBEDDED_FRAME_COOKIE_SYNC_ACTION,
  hasPendingEmbeddedCookieCleanupForProvider,
  requiresEmbeddedFrameCookieSync
} from '../modules/embedded-frame-cookies.js';
import { OPTIONAL_PROVIDER_ACCESS_SYNC_ACTION } from '../modules/optional-provider-access.js';
import {
  PERPLEXITY_PROVIDER_ID,
  createPerplexityEmbedRecovery,
  requestPerplexityBypassSync
} from '../modules/perplexity-sw-bypass.js';
import {
  DEFAULT_GEMINI_ACCOUNT_INDEX,
  GEMINI_ACCOUNT_OPTIONS,
  extractGoogleAccountIndexFromUrl,
  getGeminiAccountOptionLabel,
  getGeminiProviderUrl,
  getGeminiTemporaryChatNormalUrl,
  normalizeGeminiAccountIndex,
  toGeminiAccountSelectValue
} from '../modules/gemini-account.js';
import {
  DEFAULT_GOOGLE_PROVIDER_MODE,
  GOOGLE_PROVIDER_MODE_AI,
  GOOGLE_PROVIDER_MODE_SEARCH,
  getGoogleProviderUrl,
  normalizeGoogleProviderMode
} from '../modules/google-mode.js';
import {
  getProviderFrameOrigins,
  findMessageSourcePanel,
  getProviderOpenUrl,
  isProviderAllowedUrl,
  isProviderCurrentUrl
} from '../modules/provider-open-url.js';
import { ensureProviderCatalogMigrated, getSetting, saveSetting } from '../modules/settings.js';
import {
  setupConversationExport,
  notifyCompletionRoundStarted,
  restrictCompletionRound,
  refreshConversationExportLanguage
} from '../modules/conversation-export.js';
import {
  LAYOUT_PANEL_COUNTS,
  getAutoAdjustedLayout,
  getAutoShrunkLayout
} from '../modules/layout-auto-adjust.js';
import { applyTheme } from '../modules/theme-manager.js';
import { t, initializeLanguage, translatePage, getTranslationLocale } from '../modules/i18n.js';
import {
  RATING_PROMPT_ACTIONS,
  countSuccessfulSend,
  getRatingPromptReviewUrl,
  loadRatingPromptState,
  saveRatingPromptAction,
  shouldShowRatingPromptForRuntime
} from '../modules/rating-prompt.js';
import {
  SNAPSHOT_MAX_PROMPT_LINES,
  SNAPSHOT_MAX_SUBLINE_LINES,
  composeSnapshot,
  formatProviderList,
  formatSnapshotSubline,
  getSnapshotFileName,
  getSnapshotFrameChromeHeight,
  normalizePromptText,
  toLanguageTag
} from '../modules/share-snapshot.js';
import {
  TAB_CAPTURE_ERRORS,
  TAB_CAPTURE_KINDS,
  TabCaptureError,
  openTabCaptureSource
} from '../modules/tab-capture.js';
import {
  SNAPSHOT_MODES,
  SnapshotCancelledError,
  SnapshotLayoutChangedError,
  captureCurrentView,
  captureFullAnswers
} from '../modules/snapshot-capture.js';
import { SHARE_SNAPSHOT_ACTION, getExecuteActionShortcut } from '../modules/share-trigger.js';
import {
  PANEL_SUBMIT_ACTION_RESULT_TIMEOUT_MS,
  PANEL_TEXT_FILL_ACTION_RESULT_TIMEOUT_MS,
  PANEL_TEXT_SEND_ACTION_RESULT_TIMEOUT_MS,
  calculatePendingAttachmentIds,
  cleanStalePanelRetryState,
  createBroadcastGate,
  createPanelActionResultWaiter,
  determinePanelMessageType,
  getActiveTargetPanels,
  getFillTargetPanels,
  getPanelActionResultTimeoutMs,
  getPanelBroadcastActionParams,
  getSubmitTargetPanels,
  mergePanelFillOutcomes,
  normalizePanelResults,
  shouldClearFillPayload,
  summarizeFillResults,
  summarizeSubmitResults
} from '../modules/panel-action-results.js';
import {
  MAX_ATTACHMENT_COUNT,
  MAX_DOCUMENT_COUNT,
  formatFileSize,
  getAttachmentBadge,
  isDocumentAttachment,
  isImageAttachment,
  prepareAttachmentsForOpenModeHandoff,
  validateAttachmentFile
} from '../modules/attachment-utils.js';
import {
  getAllPrompts,
  searchPrompts,
  recordPromptUsage,
  getRecentlyUsedPrompts,
  getFavoritePrompts,
  savePrompt,
  updatePrompt,
  deletePrompt,
  getPrompt
} from '../modules/prompt-manager.js';
import {
  applyPanelFitScale,
  createPanelFitState,
  getPanelFitScale,
  updatePanelFitState
} from '../modules/panel-fit.js';
import {
  setupPanelResize,
  DEFAULT_ROW_COLUMN_WIDTH,
  formatRowColumnWidthPercent,
  getRowColumnCountForLayout,
  getRowColumnPanelCountForWidth,
  getRowColumnWidthForPanelCount
} from '../modules/panel-resize.js';
import {
  MULTI_PANEL_MUTED_SLOTS_KEY,
  matchRestoredMutedPanelIds,
  reorderPanelElementWithMoveBefore,
  resolvePanelDropTargetIndex,
  serializeMutedPanelSlots,
  supportsMoveBefore
} from '../modules/panel-reorder.js';
import {
  DEFAULT_POPUP_HEIGHT,
  DEFAULT_POPUP_WIDTH,
  HANDOFF_QUERY_PARAM,
  OpenModeSwitchUnsupportedError,
  PRESERVED_STATE_KEY,
  createHandoffStorageKey,
  generateHandoffToken,
  getHandoffTokenFromUrl,
  stripHandoffTokenFromUrl,
  switchTabOpenMode
} from '../modules/open-mode-switcher.js';
import { createPointerGuard, createPointerTracker } from '../modules/pointer-guard.js';


// ===== State Management =====
let currentLayout = '1x3';
let panels = []; // Array of { id, providerId, iframe, state }
// Re-fits pages when their panel changes width (window, layout or drag).
const panelFitObserver = typeof ResizeObserver === 'function'
  ? new ResizeObserver((entries) => {
    if (document.body.classList.contains('panel-width-sliding')) return;
    entries.forEach(({ target }) => {
      const panel = panels.find(candidate => candidate.iframe?.parentElement === target);
      if (panel) {
        updatePanelFit(panel);
      }
    });
  })
  : null;
let uploadedAttachments = []; // Array of { id, kind, name, type, ext, size, dataUrl?, bytes?, textContent?, isPlainText?, badge?, badgeTone? }
let failedFillPanelIds = new Set();
let readyToSubmitPanelIds = new Set();
let submittedPanelIds = new Set();
let pendingSubmitCycleRatingRecorded = false;
let pendingFillAttachmentIdsByPanel = new Map();
let sendStatusClearTimerId = null;
const broadcastGate = createBroadcastGate();
let fillActionRequestCounter = 0;
let fillPayloadRevision = 0;
// Latest fill outcome per panel for the current payload revision and panel set.
let fillOutcomeState = null;
// Failed panel IDs from a plain-text partial failure so retrying the same
// draft only targets panels that have not succeeded yet.
let textRetryState = null;
let loadingPanelIds = new Set(); // Track iframes still loading, used for focus protection
let newChatFocusRestoreTimerIds = [];
let focusRestoreGeneration = 0; // Bumped on every cancel so queued refocus frames are dropped
let isRestoringFocusAfterNewChat = false;
let sendFocusRestoreTimerIds = [];
let isRestoringFocusAfterSend = false;
let activeSendFocusRequestId = null;
let sendFocusRequestCounter = 0;
let sendFocusActivePanelIds = new Set();
let sendFocusFillingPanelIds = new Set(); // Panels still running the fill that started the restore
let sendFocusBusyDetectionTimeoutIds = new Map();
let sendFocusHardTimeoutIds = new Map();
let pendingResponseTimers = new Map();
let tempChatRetryTimerIds = new Map();
let tempChatCleanupTimerId = null;
let tempChatPendingPanelIds = new Set();
let tempChatDeactivationRetryTimerIds = new Map();
let tempChatDeactivationCleanupTimerId = null;
let tempChatDeactivationPendingPanelIds = new Set();
let tempChatButtonRestoreTimerId = null;
let isTemporaryChatModeEnabled = false;
let customApiHostBridge = null;
let customSwRecoveryController = null;
let perplexityEmbedRecovery = null;
let mutedPanelIds = new Set();
let maximizedPanelId = null;
let preMaximizeScrollLeft = 0;
let panelResizeController = null;
let pendingRestoredMutedSlots = null;
let activePanelDrag = null;
let lastWrittenSlotsSignature = '';
let lastWrittenProviderOrderSignature = '';
let hasExternalOrderChange = false;

// Horizontal scroll guard for 1xN narrow panels: focus()/scrollIntoView()
// inside an iframe can make the browser scroll #panel-grid to the last panel
// even when the user did not scroll. Keep the grid at the user's position
// unless a real scroll gesture is in progress.
const PANEL_SCROLL_INTENT_MESSAGE_TYPE = 'IKUNCHAT_PANEL_SCROLL_INTENT';
const IKUNCHAT_PANEL_SCROLL_POINTER_UP_MESSAGE_TYPE = 'IKUNCHAT_PANEL_SCROLL_POINTER_UP';
let panelGridTrustedScrollLeft = 0;
let panelGridUserScrollUntil = 0;
let panelGridScrollGuardInstalled = false;

function markPanelGridUserScrollIntent(duration = 500) {
  panelGridUserScrollUntil = Math.max(panelGridUserScrollUntil, performance.now() + duration);
}

function setPanelGridUserScrollIntent(duration = 500) {
  panelGridUserScrollUntil = performance.now() + duration;
}

function syncPanelGridScrollTrust() {
  const grid = document.getElementById('panel-grid');
  if (!grid) return;
  const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
  panelGridTrustedScrollLeft = Math.min(Math.max(0, grid.scrollLeft || 0), max);
}

// After a manual horizontal scroll (wheel/scrollbar), settle on a whole-panel
// boundary so the page never comes to rest showing half of an AI panel.
function snapPanelGridScrollToNearestPanel() {
  if (document.body.classList.contains('panel-width-sliding') || !isRowLayoutWidthAdjustable()) {
    return;
  }
  const grid = document.getElementById('panel-grid');
  if (!grid) return;
  const panelEls = getPanelElementList();
  if (panelEls.length < 2) return;
  const panelWidth = panelEls[0].getBoundingClientRect().width;
  if (!(panelWidth > 0)) return;

  const style = getComputedStyle(grid);
  const gap = parseFloat(style.columnGap) || 0;
  const paddingLeft = parseFloat(style.paddingLeft) || 0;
  const paddingRight = parseFloat(style.paddingRight) || 0;
  const stride = panelWidth + gap;
  if (!(stride > 0)) return;
  const perPage = Math.max(
    1,
    Math.round((grid.clientWidth - paddingLeft - paddingRight + gap) / stride)
  );
  const maxStart = Math.max(0, panelEls.length - perPage);
  const index = Math.min(maxStart, Math.max(0, Math.round(grid.scrollLeft / stride)));
  const targetEl = panelEls[index];
  const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
  const target = Math.min(max, Math.max(0, targetEl.offsetLeft - paddingLeft));
  if (Math.abs(grid.scrollLeft - target) < 0.75) return;

  markPanelGridUserScrollIntent(500);
  panelGridTrustedScrollLeft = target;
  if (typeof grid.scrollTo === 'function') {
    grid.scrollTo({ left: target, behavior: 'smooth' });
  } else {
    grid.scrollLeft = target;
  }
}

function normalizePanelGridWheelDelta(delta, deltaMode = 0) {
  const numeric = Number(delta) || 0;
  if (!numeric) return 0;
  if (deltaMode === 1) return numeric * 40;
  if (deltaMode === 2) {
    return numeric * (document.getElementById('panel-grid')?.clientWidth || 800);
  }
  return numeric;
}

// Wheel over the bottom horizontal scrollbar (and Shift/horizontal wheel
// gestures inside panels) drives the 1xN horizontal pager one whole panel at a
// time, so a single wheel notch can never settle half-way through an AI panel.
function scrollPanelGridByWheel(delta, deltaMode = 0) {
  if (maximizedPanelId || !isRowLayoutWidthAdjustable()) return false;
  const grid = document.getElementById('panel-grid');
  if (!grid) return false;
  const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
  if (max <= 1) return false;
  const amount = normalizePanelGridWheelDelta(delta, deltaMode);
  if (!amount) return false;
  const panelEls = getPanelElementList();
  if (panelEls.length < 2) return false;
  const panelWidth = panelEls[0].getBoundingClientRect().width;
  if (!(panelWidth > 0)) return false;
  const style = getComputedStyle(grid);
  const gap = parseFloat(style.columnGap) || 0;
  const paddingLeft = parseFloat(style.paddingLeft) || 0;
  const paddingRight = parseFloat(style.paddingRight) || 0;
  const stride = panelWidth + gap;
  if (!(stride > 0)) return false;
  const perPage = Math.max(
    1,
    Math.round((grid.clientWidth - paddingLeft - paddingRight + gap) / stride)
  );
  const maxStart = Math.max(0, panelEls.length - perPage);
  const currentIndex = Math.min(maxStart, Math.max(0, Math.round((grid.scrollLeft || 0) / stride)));
  const steps = Math.max(1, Math.round(Math.abs(amount) / stride));
  const nextIndex = Math.min(maxStart, Math.max(0, currentIndex + Math.sign(amount) * steps));
  if (nextIndex === currentIndex) return false;
  const target = Math.min(max, Math.max(0, panelEls[nextIndex].offsetLeft - paddingLeft));
  if (Math.abs(target - (grid.scrollLeft || 0)) < 0.75) return false;
  markPanelGridUserScrollIntent(700);
  panelGridTrustedScrollLeft = target;
  grid.scrollLeft = target;
  return true;
}

function setupPanelGridScrollGuard() {
  if (panelGridScrollGuardInstalled) return;
  const grid = document.getElementById('panel-grid');
  if (!grid) return;
  panelGridScrollGuardInstalled = true;
  syncPanelGridScrollTrust();

  let pointerActive = false;
  let lastPointerActivityAt = 0;
  let panelGridSnapTimer = 0;
  const schedulePanelGridSnap = () => {
    if (!isRowLayoutWidthAdjustable()) return;
    clearTimeout(panelGridSnapTimer);
    panelGridSnapTimer = setTimeout(() => {
      if (pointerActive && performance.now() - lastPointerActivityAt < 5000) {
        schedulePanelGridSnap();
        return;
      }
      snapPanelGridScrollToNearestPanel();
    }, 180);
  };
  const isInsideGrid = (target) => target === grid || (target instanceof Node && grid.contains(target));
  const isGridKeyboardTarget = () => {
    const active = document.activeElement;
    return active === grid || (active instanceof Node && grid.contains(active));
  };

  window.addEventListener('wheel', (event) => {
    if (isInsideGrid(event.target)) markPanelGridUserScrollIntent(450);
  }, { capture: true, passive: true });

  // Plain wheel over the grid surface / bottom scrollbar scrolls the row
  // layout left and right instead of doing nothing. Vertical scrolling inside
  // an AI panel is handled by that panel's own iframe and is left untouched.
  grid.addEventListener('wheel', (event) => {
    if (event.ctrlKey || event.shiftKey || event.defaultPrevented) return;
    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);
    const delta = absX > absY ? event.deltaX : event.deltaY;
    if (scrollPanelGridByWheel(delta, event.deltaMode)) {
      event.preventDefault();
    }
  }, { passive: false });

  const markTouch = (event) => {
    if (isInsideGrid(event.target)) markPanelGridUserScrollIntent(450);
  };
  window.addEventListener('touchstart', markTouch, { capture: true, passive: true });
  window.addEventListener('touchmove', markTouch, { capture: true, passive: true });

  window.addEventListener('keydown', (event) => {
    // Only arrow/page/Space keys aimed at the grid itself count as scrolling.
    // Do not treat Shift+anything (e.g. IME switching or typing capitals in the
    // unified input) or keys typed in the input box as scroll permission.
    if (!isGridKeyboardTarget()) return;
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown', ' '];
    if (!keys.includes(event.key)) return;
    markPanelGridUserScrollIntent(500);
  }, true);

  grid.addEventListener('pointerdown', () => {
    pointerActive = true;
    lastPointerActivityAt = performance.now();
    markPanelGridUserScrollIntent(450);
  }, true);

  window.addEventListener('pointermove', (event) => {
    if (!pointerActive) return;
    if (!(event.buttons & 1)) {
      // The pointer was released somewhere we did not see (e.g. an iframe or
      // outside the window). Never leave the scroll guard permanently open.
      endPointer();
      return;
    }
    lastPointerActivityAt = performance.now();
  }, true);

  const endPointer = () => {
    if (!pointerActive) return;
    pointerActive = false;
    // Inertia/snap scroll after releasing the scrollbar should still be
    // accepted, but only briefly. Override (do not extend) the pointerdown
    // permission so the guard is never left open for a long time.
    setPanelGridUserScrollIntent(450);
  };
  window.addEventListener('pointerup', endPointer, true);
  window.addEventListener('pointercancel', endPointer, true);
  window.addEventListener('blur', endPointer);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) endPointer();
  });

  // Wheel/touch gestures that start inside a panel iframe do not bubble to
  // this document, so the content script forwards an intent message.
  window.addEventListener('message', (event) => {
    const fromNativePanel = Boolean(event?.__ikunNativePanelId) && Array.isArray(panels) &&
      panels.some((panel) => panel?.nativeView === true && panel?.id === event.__ikunNativePanelId);
    if (!fromNativePanel && (!Array.isArray(panels) || !panels.some((panel) => panel?.iframe?.contentWindow === event.source))) return;
    if (event?.data?.type === IKUNCHAT_PANEL_SCROLL_POINTER_UP_MESSAGE_TYPE) {
      endPointer();
      return;
    }
    if (event?.data?.type !== PANEL_SCROLL_INTENT_MESSAGE_TYPE) return;
    markPanelGridUserScrollIntent(500);
  });

  grid.addEventListener('scroll', () => {
    const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
    const current = grid.scrollLeft;
    const now = performance.now();
    // A pointerdown inside the grid grants temporary scrolling, but if we
    // never saw its pointerup (released inside an iframe/outside Chrome) the
    // guard must recover instead of staying open forever.
    const pointerFresh = pointerActive && (now - lastPointerActivityAt < 5000);
    if (pointerActive && !pointerFresh) pointerActive = false;
    const userScrolling = pointerFresh || now < panelGridUserScrollUntil;
    if (userScrolling) {
      if (pointerFresh) lastPointerActivityAt = now;
      panelGridTrustedScrollLeft = Math.min(Math.max(0, current), max);
      schedulePanelGridSnap();
      return;
    }
    const target = Math.min(Math.max(panelGridTrustedScrollLeft, 0), max);
    if (Math.abs(current - target) > 1) {
      // Snap back immediately instead of inheriting any CSS smooth scroll, so
      // focus()/scrollIntoView() inside an off-screen iframe never visibly
      // drags the grid backwards before returning.
      try {
        grid.scrollTo({ left: target, behavior: 'instant' });
      } catch {
        grid.scrollLeft = target;
      }
    } else if (max === 0 && panelGridTrustedScrollLeft !== 0) {
      panelGridTrustedScrollLeft = 0;
    }
  }, { passive: true });

  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(() => {
      updatePanelGridScrollTail();
    });
    observer.observe(grid);
  }
}

// Row layouts sized by percentage already end each horizontal scroll stop on
// a full page of panels with equal outer margins. Keep free scrolling so
// focus()/scrollIntoView() inside an iframe cannot jump between pages.
function updatePanelGridScrollTail() {
  const grid = document.getElementById('panel-grid');
  if (!grid) return;

  const isRowLayout = /^1x(\d+)$/.test(currentLayout || '') && currentLayout !== '1x1';
  const tail = grid.querySelector(':scope > .panel-grid-scroll-tail');

  if (tail) {
    tail.style.display = 'none';
    tail.style.width = '0px';
  }

  grid.style.scrollSnapType = isRowLayout ? 'none' : '';
}

// Clicking a top provider tab jumps to that panel window and aligns its left
// edge with the left edge of the panel grid.
function scrollPanelToLeftEdge(panelId, { smooth = true } = {}) {
  const grid = document.getElementById('panel-grid');
  if (!grid) return;

  if (maximizedPanelId) {
    restoreMaximizedPanel();
  }

  const panelEl = document.getElementById(panelId);
  if (!panelEl) return;

  updatePanelGridScrollTail();
  const gridRect = grid.getBoundingClientRect();
  const panelRect = panelEl.getBoundingClientRect();
  const gridStyle = getComputedStyle(grid);
  const paddingLeft = parseFloat(gridStyle.paddingLeft) || 0;
  // Keep the same gap to the left border as between panels and to the right border.
  const target = Math.max(0, grid.scrollLeft + panelRect.left - gridRect.left - paddingLeft);
  const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
  const clampedTarget = Math.min(target, max);

  markPanelGridUserScrollIntent(1800);
  panelGridTrustedScrollLeft = clampedTarget;
  if (typeof grid.scrollTo === 'function') {
    grid.scrollTo({ left: clampedTarget, behavior: smooth ? 'smooth' : 'instant' });
  } else {
    grid.scrollLeft = clampedTarget;
  }
  if (!smooth) {
    grid.scrollLeft = clampedTarget;
  }
}

// Inline SVG icons keep `.material-symbols-outlined` subset checks and DOM span queries clean.
const DRAG_HANDLE_ICON_SVG = '<svg class="panel-icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
const MUTE_ACTIVE_ICON_SVG = '<svg class="panel-icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
const MUTE_MUTED_ICON_SVG = '<svg class="panel-icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
const MAXIMIZE_ICON_SVG = '<svg class="panel-icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 4h6v6h-2V7.41l-4.29 4.3-1.42-1.42L16.59 6H14V4zM4 14h2v2.59l4.29-4.3 1.42 1.42L7.41 18H10v2H4v-6z"/></svg>';
const RESTORE_ICON_SVG = '<svg class="panel-icon-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20 5.41L15.41 10H18v2h-6V6h2v2.59L18.59 4 20 5.41zM4 18.59L8.59 14H6v-2h6v6h-2v-2.59L5.41 20 4 18.59z"/></svg>';
// Paired up/down arrows: the up arrow keeps only its left head wing,
// the down arrow keeps only its right head wing.
const SYNC_LOGIN_ICON_SVG = '<svg class="panel-icon-svg sync-login-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.5 2.5L2 9.5L6.5 8.6V21H8.5V2.5Z"/><path d="M16.5 21.5L22 14.5L17.5 15.4V3H15.5V21.5Z"/></svg>';
const CHIP_MUTED_ICON_SVG = '<svg class="panel-selector-mute-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';

function getResolvedHostTheme() {
  return isDarkThemeActive() ? 'dark' : 'light';
}

function getThemeAwareProviderIcon(provider) {
  return getProviderIcon(provider);
}

function isDarkThemeActive() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function getDropdownThemePalette() {
  if (isDarkThemeActive()) {
    return {
      menuBackground: '#272724',
      menuBorder: 'rgba(255, 255, 255, 0.16)',
      menuText: '#f3f2ee',
      itemHoverBackground: '#2c2c29',
      selectedBackground: 'rgba(110, 168, 254, 0.18)',
      selectedText: '#8db4ff'
    };
  }

  return {
    menuBackground: '#ffffff',
    menuBorder: 'rgba(26, 26, 26, 0.14)',
    menuText: '#1a1a1a',
    itemHoverBackground: '#f6f4f0',
    selectedBackground: '#ebf2fe',
    selectedText: '#174bab'
  };
}

function getLocalizedText(key, fallback, substitutions = null) {
  const message = t(key, substitutions);
  const fallbackValues = substitutions === null
    ? []
    : (Array.isArray(substitutions) ? substitutions : [substitutions]);
  const resolvedFallback = fallbackValues.reduce(
    (text, value, index) => text.replaceAll(`$${index + 1}`, value),
    fallback
  );
  return message && message !== key ? message : resolvedFallback;
}

function refreshThemeAwareProviderIcons() {
  document.querySelectorAll('img[data-provider-id]').forEach((img) => {
    const provider = getProviderById(img.dataset.providerId);
    if (!provider) return;
    img.src = getThemeAwareProviderIcon(provider);
  });
}
let currentGoogleProviderMode = DEFAULT_GOOGLE_PROVIDER_MODE;
let currentGeminiAccountIndex = DEFAULT_GEMINI_ACCOUNT_INDEX;
let pendingRestoredPanelAccounts = null;

// 提示词编辑器状态
let currentEditingPromptId = null;

// Open mode state
let isPopupWindow = false;   // Whether the current window is a popup window
let currentTabId = null;
let lastNormalWindowId = null;
let isTogglingOpenMode = false;
let tabAttachmentListenerRegistered = false;
let pendingTabAttachmentWindowId = null;

// Default panel configuration
const DEFAULT_PROVIDERS = DEFAULT_PROVIDER_IDS;
const MAX_PANELS = 20;
const PENDING_MULTI_PANEL_ACTION_KEY = 'pendingMultiPanelAction';
const SEND_FOCUS_RESTORE_DELAYS = [0, 80, 200, 400, 800, 1500, 2500, 4000, 6000, 8000, 10000, 12000];
const SEND_FOCUS_NO_BUSY_TIMEOUT_MS = 2000;
const SEND_FOCUS_HARD_TIMEOUT_MS = 90000;
const MULTI_PANEL_PROVIDER_STATUS_CONTEXT = 'multi-panel-provider-status';
const IKUNCHAT_PROVIDER_BUSY = 'IKUNCHAT_PROVIDER_BUSY';
const IKUNCHAT_PROVIDER_IDLE = 'IKUNCHAT_PROVIDER_IDLE';
const IKUNCHAT_PROVIDER_RESPONSE_COMPLETE = 'IKUNCHAT_PROVIDER_RESPONSE_COMPLETE';
const RESPONSE_TIMEOUT_WARNING_MS = 4 * 60 * 1000;
const IKUNCHAT_PROVIDER_USER_INTERACTION = 'IKUNCHAT_PROVIDER_USER_INTERACTION';
const IKUNCHAT_TEMP_CHAT_ENABLED = 'IKUNCHAT_TEMP_CHAT_ENABLED';
const IKUNCHAT_TEMP_CHAT_DISABLED = 'IKUNCHAT_TEMP_CHAT_DISABLED';
const IKUNCHAT_PROVIDER_LOCATION = 'IKUNCHAT_PROVIDER_LOCATION';
const IKUNCHAT_PAGE_WIDTH = 'IKUNCHAT_PAGE_WIDTH';
const IKUNCHAT_PROVIDER_VERIFICATION = 'IKUNCHAT_PROVIDER_VERIFICATION';
const IKUNCHAT_PROVIDER_ALERT_STATE = 'IKUNCHAT_PROVIDER_ALERT_STATE';
const TEMP_CHAT_RETRY_DELAYS = [1200, 2500, 4000];
const CUSTOM_TEMP_CHAT_RETRY_DELAYS = [150, 800, 2000];
const TEMP_CHAT_OPERATION_TIMEOUT_MS = 5000;
let isInitialized = false;

function normalizeLayout(layout) {
  if (LAYOUT_PANEL_COUNTS[layout]) {
    return layout;
  }
  return '1x3';
}

function handleHostThemeChanged() {
  refreshThemeAwareProviderIcons();
  customApiHostBridge?.broadcastTheme(getResolvedHostTheme());
}

// ===== Initialization =====
async function init() {
  setupNativePanelBridge();
  document.addEventListener('ikunchat:themechange', handleHostThemeChanged);
  await loadCustomProviders();
  await applyTheme();
  customApiHostBridge?.dispose();
  customApiHostBridge = createCustomApiHostBridge({
    getPanels: () => panels,
    getTheme: getResolvedHostTheme
  });
  customSwRecoveryController?.dispose();
  customSwRecoveryController = createCustomSwRecoveryController({
    getPanels: () => panels,
    isCustomWebProvider,
    getProviderOrigin: (providerId) => getCustomProviderOrigin(providerId),
    syncAccess: requestOptionalProviderAccessSync,
    reloadPanel: (panel, targetUrl, options) => reloadPanelIframe(panel, targetUrl, options)
  });
  perplexityEmbedRecovery?.dispose();
  perplexityEmbedRecovery = createPerplexityEmbedRecovery({
    isPanelStillValid: (panelId) => panels.some((p) => p.id === panelId),
    reloadPanel: (panel, targetUrl, options) => reloadPanelIframe(panel, targetUrl, options),
    prepareBypass: (opts) => requestPerplexityBypassSync(opts),
    prepareTimeoutMs: 4000
  });
  await initializeLanguage();
  translatePage();
  applyLayoutOptionTitles();
  registerRuntimeMessageListener();
  registerStorageChangeListener();
  registerTabAttachmentListener();

  // Detect window type and load mode
  await detectWindowType();

  // Apply one-time provider catalog migration before reading panel settings
  await ensureProviderCatalogMigrated();

  // Restore state if needed (after mode switch)
  await restoreStateIfNeeded();

  // Load saved settings
  await loadSettings();

  panelResizeController = await setupPanelResize({
    grid: document.getElementById('panel-grid'),
    getLayout: () => currentLayout,
    storage: chrome.storage.local,
    label: t('panelResizeHandle')
  });
  setupPanelGridScrollGuard();
  setupLayoutWidthSlider();

  // Initialize panels
  await initializePanels();
  refreshPanelHeaderLocalizedTexts();
  updateActionButtons();
  updatePanelGridScrollTail();

  // Setup event listeners
  setupEventListeners();
  setupRatingPrompt();
  setupConversationExport({
    getPanels: () => panels,
    getActivePanels: () => getActivePanels(panels),
    getProviderName: (providerId) => getProviderById(providerId)?.name || providerId,
    postToPanel: (panelInfo, message) => {
      const targetPanel = panels.find((candidate) => candidate.id === panelInfo?.panelId);
      if (!targetPanel) throw new Error('panel-not-found');
      postToPanelFrame(targetPanel, message);
    },
    showToast
  });
  updateTemporaryChatButtonState();
  focusUnifiedInput({ force: true });

  isInitialized = true;
  await handlePendingMultiPanelAction();
}

function focusUnifiedInput({ force = false } = {}) {
  if (typeof document === 'undefined') {
    return;
  }
  const inputTextarea = document.getElementById('unified-input');
  if (!inputTextarea) {
    return;
  }

  const active = document.activeElement;
  const shouldFocus = force || !active || active.tagName === 'IFRAME' || active === document.body;
  if (!shouldFocus) {
    return;
  }

  // A click into a panel can cancel the protection before this frame runs.
  const generation = focusRestoreGeneration;
  requestAnimationFrame(() => {
    if (
      typeof document === 'undefined' ||
      generation !== focusRestoreGeneration ||
      (!force && !shouldPreserveUnifiedInputFocus())
    ) {
      return;
    }
    const currentActive = document.activeElement;
    if (
      !force &&
      currentActive &&
      currentActive.tagName !== 'IFRAME' &&
      currentActive !== document.body &&
      currentActive !== document.documentElement &&
      currentActive !== inputTextarea
    ) {
      return;
    }
    // The user moved on to a dialog or dropdown menu, e.g. to edit a snapshot title or pick a provider.
    if (isFocusInOpenModal() || isFocusInOpenDropdownMenu()) {
      return;
    }
    try {
      inputTextarea.focus({ preventScroll: true });
    } catch {
      inputTextarea.focus();
    }
  });
}

// Main process calls this from before-input-event so Alt+Q also works while
// keyboard focus is inside a cross-origin provider iframe.
window.__ikunFocusUnifiedInput = () => focusUnifiedInput({ force: true });

document.addEventListener('keydown', (event) => {
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }
  if (event.code === 'KeyQ' || String(event.key || '').toLowerCase() === 'q') {
    event.preventDefault();
    focusUnifiedInput({ force: true });
  }
}, true);

function isFocusInOpenModal() {
  const modal = document.activeElement?.closest?.('.modal');
  return Boolean(modal) && modal.style.display !== 'none';
}

function isFocusInOpenDropdownMenu() {
  return Boolean(
    document.activeElement?.closest?.('.add-panel-menu, .provider-switcher-menu, [role="menu"]')
  );
}

function shouldPreserveUnifiedInputFocus() {
  return loadingPanelIds.size > 0 || isRestoringFocusAfterNewChat || isRestoringFocusAfterSend;
}

function isGoogleProvider(providerId) {
  return providerId === 'google';
}

function isGeminiProvider(providerId) {
  return providerId === 'gemini';
}

export function isSendFocusTrackedProvider(providerId) {
  return providerId === 'chatgpt' || providerId === 'aistudio';
}

function isCustomWebProvider(providerId) {
  const descriptor = getProviderDescriptor(providerId);
  return Boolean(descriptor?.access === 'custom' && descriptor.customKind !== 'api');
}

function requiresOptionalProviderAccessSync(providerId) {
  const descriptor = getProviderDescriptor(providerId);
  return descriptor?.access === 'optional' || descriptor?.access === 'custom';
}

async function requestOptionalProviderAccessSync() {
  if (!chrome?.runtime?.sendMessage) {
    return;
  }
  try {
    const response = await chrome.runtime.sendMessage({
      action: OPTIONAL_PROVIDER_ACCESS_SYNC_ACTION
    });
    if (response && response.success === false) {
      console.warn('[Multi-Panel] Optional provider access sync failed:', response.error);
    }
  } catch (error) {
    console.warn('[Multi-Panel] Optional provider access sync failed:', error);
  }
}

// The service worker owns the forwarding rule and serializes updates to it;
// a failed sync must not block the panel from loading.
async function requestGrokWebSocketCookieSync() {
  try {
    const response = await chrome.runtime.sendMessage({ action: GROK_WEBSOCKET_COOKIE_SYNC_ACTION });
    if (!response?.success) {
      console.warn('[Multi-Panel] Grok WebSocket cookie sync failed:', response?.error);
    }
  } catch (error) {
    console.warn('[Multi-Panel] Grok WebSocket cookie sync failed:', error);
  }
}

async function requestEmbeddedFrameCookieSync() {
  if (!chrome?.runtime?.sendMessage) {
    return null;
  }
  try {
    const response = await chrome.runtime.sendMessage({ action: EMBEDDED_FRAME_COOKIE_SYNC_ACTION });
    if (response && (response.success === false || response.ok === false)) {
      console.warn(
        '[Multi-Panel] Embedded frame cookie sync incomplete:',
        response.error || `pending cleanups: ${response.pendingCleanupCount || 0}`
      );
    }
    return response || null;
  } catch (error) {
    console.warn('[Multi-Panel] Embedded frame cookie sync failed:', error);
    return null;
  }
}

function getPanelGeminiAccountIndex(panel) {
  if (!panel || !isGeminiProvider(panel.providerId)) {
    return DEFAULT_GEMINI_ACCOUNT_INDEX;
  }
  return normalizeGeminiAccountIndex(
    panel.geminiAccountIndex !== undefined ? panel.geminiAccountIndex : currentGeminiAccountIndex
  );
}

function getTemporaryChatNormalUrl(providerId, panel = null) {
  const geminiAccountIndex = panel ? getPanelGeminiAccountIndex(panel) : currentGeminiAccountIndex;
  if (isGeminiProvider(providerId) && geminiAccountIndex !== null) {
    return getGeminiTemporaryChatNormalUrl(geminiAccountIndex);
  }

  const configuredNormalUrl = getProviderTemporaryChatNormalUrl(providerId);
  if (configuredNormalUrl !== null) {
    return configuredNormalUrl;
  }

  const provider = getProviderById(providerId);
  if (!provider) {
    return '';
  }

  return isGoogleProvider(providerId)
    ? getGoogleProviderUrl(currentGoogleProviderMode)
    : provider.url;
}

function getPanelProviderMode(panel) {
  return isGoogleProvider(panel.providerId) ? currentGoogleProviderMode : null;
}

// ---------------------------------------------------------------------------
// Native WebContentsView panels (Qwen CN)
// Qwen runs as a top-level document in a WebContentsView owned by the main
// process instead of an iframe. The panel keeps a hidden placeholder iframe
// (so legacy code touching panel.iframe / contentWindow keeps working) and
// forwards messages / bounds through window.__ikunNativePanelBridge.
// ---------------------------------------------------------------------------
const NATIVE_PANEL_PROVIDER_IDS = new Set(['qwen-cn', 'duck-ai', 'xiaohuanxiong', 'xinghuo', 'stepfun-studio']);
const NATIVE_PANEL_OCCLUDING_MODAL_IDS = [
  'layout-modal',
  'prompt-modal',
  'prompt-editor-modal',
  'variable-modal',
  'share-modal'
];
const nativePanelBoundsState = new Map();
let nativePanelBoundsTimerId = null;
let nativePanelBoundsRafId = null;
let nativePanelGlobalListenersBound = false;
let nativePanelBridgeWired = false;

function getNativePanelBridge() {
  try {
    return typeof window !== 'undefined' && window.__ikunNativePanelBridge
      ? window.__ikunNativePanelBridge
      : null;
  } catch {
    return null;
  }
}

// Resolve allowedHosts / frameOrigins from the full provider descriptor.
// getProviderById() intentionally returns a slim UI object without host rules,
// so using it here yields an empty host list and breaks sync reload matching.
function getProviderMatchHosts(providerId) {
  const provider = getProviderDescriptor(providerId);
  if (!provider) return [];
  return Array.from(new Set([
    ...(provider.allowedHosts || []).map((h) => String(h).toLowerCase()),
    ...(provider.frameOrigins || []).map((u) => {
      try {
        const parsed = new URL(u);
        return /^https?:$/i.test(parsed.protocol) ? parsed.hostname.toLowerCase() : '';
      } catch { return ''; }
    })
  ].filter(Boolean)));
}

function isNativePanelProvider(providerId) {
  return NATIVE_PANEL_PROVIDER_IDS.has(providerId) && Boolean(getNativePanelBridge());
}

function isNativePanel(panel) {
  return Boolean(
    panel &&
    panel.nativeView === true &&
    NATIVE_PANEL_PROVIDER_IDS.has(panel.providerId) &&
    getNativePanelBridge()
  );
}

function isNativePanelOccluded() {
  if (isCapturingSnapshot) {
    return true;
  }
  if (document.hidden) {
    return true;
  }
  // Dropdown menus rendered inside the renderer (add panel, provider switcher,
  // error list) are still painted below native WebContentsView panels. Hide
  // native views while any dropdown is open so the menu is not covered.
  if (document.querySelector('.add-panel-menu, .provider-switcher-menu, .panel-error-menu')) {
    return true;
  }
  for (const modalId of NATIVE_PANEL_OCCLUDING_MODAL_IDS) {
    const modal = document.getElementById(modalId);
    if (modal && modal.style.display && modal.style.display !== 'none') {
      return true;
    }
  }
  try {
    const modals = document.querySelectorAll('.modal');
    for (const modal of modals) {
      if (!modal.style || !modal.style.display || modal.style.display === 'none') {
        continue;
      }
      const computed = window.getComputedStyle(modal);
      if (computed.display !== 'none' && computed.visibility !== 'hidden' && computed.opacity !== '0') {
        return true;
      }
    }
  } catch {
    // ignore
  }
  return false;
}

function computeNativePanelBounds(panel) {
  const panelEl = document.getElementById(panel.id);
  const container = panel.iframe?.parentElement;
  if (!panelEl || !container) {
    return { visible: false };
  }
  const panelStyle = window.getComputedStyle(panelEl);
  if (panelStyle.display === 'none' || panelStyle.visibility === 'hidden') {
    return { visible: false };
  }
  const rect = container.getBoundingClientRect();
  const fallbackSize = {
    width: Math.round(rect.width) >= 4 ? Math.round(rect.width) : 800,
    height: Math.round(rect.height) >= 4 ? Math.round(rect.height) : 600
  };
  if (!(rect.width >= 4) || !(rect.height >= 4)) {
    return { visible: false, width: fallbackSize.width, height: fallbackSize.height };
  }
  const grid = document.getElementById('panel-grid');
  const gridRect = grid ? grid.getBoundingClientRect() : null;
  const clipLeft = Math.max(0, gridRect ? gridRect.left : 0);
  const clipTop = Math.max(0, gridRect ? gridRect.top : 0);
  const clipRight = Math.min(window.innerWidth, gridRect ? gridRect.right : window.innerWidth);
  const clipBottom = Math.min(window.innerHeight, gridRect ? gridRect.bottom : window.innerHeight);
  const left = Math.max(rect.left, clipLeft);
  const top = Math.max(rect.top, clipTop);
  const right = Math.min(rect.right, clipRight);
  const bottom = Math.min(rect.bottom, clipBottom);
  const width = Math.round(right - left);
  const height = Math.round(bottom - top);
  if (width < 4 || height < 4) {
    return { visible: false, width: fallbackSize.width, height: fallbackSize.height };
  }
  if (isNativePanelOccluded()) {
    return { visible: false, width: fallbackSize.width, height: fallbackSize.height };
  }
  return {
    x: Math.round(left),
    y: Math.round(top),
    width,
    height,
    visible: true
  };
}

function syncNativePanelBounds(panel, force = false) {
  if (!isNativePanel(panel) || !panel.nativeAttached) {
    return;
  }
  const bridge = getNativePanelBridge();
  if (!bridge) {
    return;
  }
  const bounds = computeNativePanelBounds(panel);
  const key = bounds.visible
    ? `1:${bounds.x},${bounds.y},${bounds.width},${bounds.height}`
    : '0';
  if (!force && nativePanelBoundsState.get(panel.id) === key) {
    return;
  }
  nativePanelBoundsState.set(panel.id, key);
  try {
    bridge.setBounds(panel.id, bounds).catch(() => {});
  } catch {
    // ignore
  }
}

function stopNativePanelBoundsLoop() {
  if (nativePanelBoundsTimerId !== null) {
    clearInterval(nativePanelBoundsTimerId);
    nativePanelBoundsTimerId = null;
  }
  if (nativePanelBoundsRafId !== null) {
    if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(nativePanelBoundsRafId);
    else clearTimeout(nativePanelBoundsRafId);
    nativePanelBoundsRafId = null;
  }
}

function syncAllNativePanelBounds(force = false) {
  const nativePanels = panels.filter((panel) => isNativePanel(panel));
  if (!nativePanels.length) {
    stopNativePanelBoundsLoop();
    return;
  }
  nativePanels.forEach((panel) => syncNativePanelBounds(panel, force));
}

function scheduleNativePanelBoundsSync() {
  if (nativePanelBoundsRafId !== null) {
    return;
  }
  const schedule = typeof requestAnimationFrame === 'function'
    ? requestAnimationFrame
    : (cb) => setTimeout(cb, 16);
  nativePanelBoundsRafId = schedule(() => {
    nativePanelBoundsRafId = null;
    syncAllNativePanelBounds();
  });
}

function ensureNativePanelBoundsLoop() {
  bindNativePanelGlobalEvents();
  if (nativePanelBoundsTimerId === null) {
    nativePanelBoundsTimerId = setInterval(() => syncAllNativePanelBounds(), 120);
  }
  scheduleNativePanelBoundsSync();
}

function bindNativePanelGlobalEvents() {
  if (nativePanelGlobalListenersBound) {
    return;
  }
  nativePanelGlobalListenersBound = true;
  window.addEventListener('resize', scheduleNativePanelBoundsSync);
  document.addEventListener('scroll', scheduleNativePanelBoundsSync, true);
  document.addEventListener('visibilitychange', () => {
    syncAllNativePanelBounds(true);
  });
  window.addEventListener('focus', scheduleNativePanelBoundsSync);
  window.addEventListener('blur', scheduleNativePanelBoundsSync);
}

async function attachNativePanelView(panel, url) {
  const bridge = getNativePanelBridge();
  if (!bridge || !isNativePanel(panel)) {
    return;
  }
  bindNativePanelGlobalEvents();
  const token = (panel.nativeAttachToken || 0) + 1;
  panel.nativeAttachToken = token;
  try {
    const result = await bridge.attach(
      panel.id,
      url || getProviderFrameUrl(panel.providerId, panel),
      panel.providerId
    );
    if (!panels.includes(panel) || panel.nativeAttachToken !== token || !isNativePanel(panel)) {
      return;
    }
    if (result && result.ok) {
      panel.nativeAttached = true;
      panel.nativeViewId = result.viewId || null;
      panel.nativeLoaded = false;
      nativePanelBoundsState.delete(panel.id);
      ensureNativePanelBoundsLoop();
      syncNativePanelBounds(panel, true);
    } else {
      console.warn('[Multi-Panel] Native view attach failed:', result);
    }
  } catch (error) {
    console.warn('[Multi-Panel] Native view attach error:', error);
  }
}

function destroyNativePanelView(panel) {
  if (!panel) {
    return;
  }
  const bridge = getNativePanelBridge();
  panel.nativeAttachToken = (panel.nativeAttachToken || 0) + 1;
  nativePanelBoundsState.delete(panel.id);
  if (panel.nativeAttached && bridge) {
    try {
      bridge.destroy(panel.id).catch(() => {});
    } catch {
      // ignore
    }
  }
  panel.nativeAttached = false;
  panel.nativeLoaded = false;
  panel.nativeViewId = null;
}

function handleNativeViewEvent(payload) {
  if (!payload || typeof payload !== 'object') {
    return;
  }
  const panel = panels.find((candidate) => candidate.id === payload.panelId);
  if (!panel || !isNativePanel(panel)) {
    return;
  }
  const panelEl = document.getElementById(panel.id);
  const loadingEl = panelEl?.querySelector('.panel-loading');
  const provider = getProviderById(panel.providerId);
  if (payload.type === 'did-finish-load') {
    clearPanelResponsePending(panel.id);
    if (loadingEl) {
      delete loadingEl.dataset.blockedReason;
      loadingEl.classList.add('hidden');
    }
    panel.nativeLoaded = true;
    panel.state = 'ready';
    if (panel.sendError) {
      panel.sendError = null;
      updatePanelErrorButton();
    }
    setTimeout(() => {
      loadingPanelIds.delete(panel.id);
    }, 3000);
    ensureNativePanelBoundsLoop();
    syncNativePanelBounds(panel, true);
  } else if (payload.type === 'did-fail-load' || payload.type === 'render-process-gone') {
    if (loadingEl && provider) {
      renderPanelLoadingContent(
        loadingEl,
        provider,
        getLocalizedText('panelLoadFailed', 'Failed to load $1', [provider.name])
      );
      loadingEl.classList.remove('hidden');
    }
    panel.nativeLoaded = false;
    panel.pageErrorActive = true;
    loadingPanelIds.delete(panel.id);
    syncPanelVerificationIndicator(panel);
  } else if (payload.type === 'did-navigate') {
    syncNativePanelBounds(panel, true);
  }
}

function setupNativePanelBridge() {
  const bridge = getNativePanelBridge();
  if (!bridge || nativePanelBridgeWired) {
    return;
  }
  nativePanelBridgeWired = true;
  try {
    bridge.onViewMessage((payload) => {
      if (!payload || typeof payload.panelId !== 'string') {
        return;
      }
      const panel = panels.find((candidate) => candidate.id === payload.panelId && isNativePanel(candidate));
      if (!panel) {
        return;
      }
      const data = payload.data;
      if (!data || typeof data !== 'object') {
        return;
      }
      const origin = getProviderFrameOrigins(panel.providerId)[0] || 'https://www.qianwen.com';
      let event;
      try {
        event = new MessageEvent('message', { data, origin, source: null });
      } catch (error) {
        return;
      }
      try {
        Object.defineProperty(event, '__ikunNativePanelId', {
          value: panel.id,
          enumerable: false,
          configurable: true
        });
      } catch {
        return;
      }
      window.dispatchEvent(event);
    });
    bridge.onViewEvent(handleNativeViewEvent);
    if (typeof bridge.onLoginWindowClosed === 'function') {
      bridge.onLoginWindowClosed((payload) => {
        const providerId = payload?.providerId;
        if (!providerId) return;
        panels.filter((p) => p.providerId === providerId).forEach((p) => {
          reloadPanelIframe(p);
        });
      });
    }
    try {
      window.__ikunGetSyncLoginStatus = () => {
        const map = new Map();
        for (const p of panels) {
          if (!p || !p.providerId || map.has(p.providerId)) continue;
          if (['google', 'google-search', 'google-ai-mode'].includes(p.providerId)) continue;
          const provider = getProviderById(p.providerId);
          if (!provider) continue;
          let liveUrl = '';
          try { liveUrl = p.iframe && p.iframe.contentWindow ? p.iframe.contentWindow.location.href : ''; } catch (_) {}
          const iframeSrc = p.iframe?.src || '';
          const effectiveUrl = liveUrl || p.lastReportedAllowedUrl || p.currentUrl || iframeSrc || '';
          let loginRequired = Boolean(p.loginRequired);
          if (p.frameErrorUrl) loginRequired = true;
          if (p.authLoginRedirect) loginRequired = true;
          if (/accounts\.google\.com\/.*(ServiceLogin|signin)|chrome-error:\/\//i.test(effectiveUrl)) {
            loginRequired = true;
          }
          let loginUrl = '';
          try {
            loginUrl = getProviderOpenUrl(provider, null, getPanelProviderMode(p), {
              geminiAccountIndex: getPanelGeminiAccountIndex(p)
            }) || provider.url || iframeSrc;
          } catch (_) {
            loginUrl = provider.url || iframeSrc;
          }
          if (p.providerId === 'gemini') loginUrl = 'https://gemini.google.com/';
          map.set(p.providerId, {
            providerId: p.providerId,
            label: provider.name || p.providerId,
            loginRequired,
            url: loginUrl
          });
        }
        return Array.from(map.values());
      };
      window.__ikunApplySyncLoginBanners = (providerIds) => {
        applySyncLoginBanners(providerIds);
      };
    } catch (_) {}

    if (typeof bridge.onGeminiFrameRecover === 'function') {
      let lastGeminiRecoverAt = 0;
      bridge.onGeminiFrameRecover(() => {
        const now = Date.now();
        if (now - lastGeminiRecoverAt < 20000) return;
        lastGeminiRecoverAt = now;
        setTimeout(() => {
          for (const p of panels) {
            if (!p || p.providerId !== 'gemini' || p.nativeView || !p.iframe) continue;
            try {
              p.frameErrorUrl = null;
              p.authLoginRedirect = false;
              p.iframe.src = 'https://gemini.google.com/';
              p.loginRequired = false;
              removePanelForceLoginOverlay(p);
              syncPanelVerificationIndicator(p);
            } catch (_) {}
          }
        }, 1200);
      });
    }

    if (typeof bridge.onPanelFrameFailed === 'function') {
      bridge.onPanelFrameFailed((payload) => {
        const failedUrl = payload && typeof payload.url === 'string' ? payload.url : '';
        if (!failedUrl) return;
        const targetPanelId = payload && payload.panelId ? String(payload.panelId) : '';
        let failedHost = '';
        try { failedHost = new URL(failedUrl).hostname.toLowerCase(); } catch (_) { return; }
        for (const p of panels) {
          if (!p || p.nativeView || !p.iframe) continue;
          if (targetPanelId && p.id !== targetPanelId) continue;
          const hosts = getProviderMatchHosts(p.providerId);
          const matched = hosts.some((h) => failedHost === h || failedHost.endsWith('.' + h));
          if (!matched) continue;
          p.frameErrorUrl = failedUrl;
          syncPanelVerificationIndicator(p);
          refreshPanelErrorOverlay(p);
        }
      });
    }

    if (typeof bridge.onPanelFrameNavigated === 'function') {
      bridge.onPanelFrameNavigated((payload) => {
        const navUrl = payload && typeof payload.url === 'string' ? payload.url : '';
        if (!/^https?:/i.test(navUrl)) return;
        const targetPanelId = payload && payload.panelId ? String(payload.panelId) : '';
        let navHost = '';
        try { navHost = new URL(navUrl).hostname.toLowerCase(); } catch (_) { return; }
        for (const p of panels) {
          if (!p || p.nativeView || !p.iframe) continue;
          if (targetPanelId && p.id !== targetPanelId) continue;
          const hosts = getProviderMatchHosts(p.providerId);
          const matched = hosts.some((h) => navHost === h || navHost.endsWith('.' + h));
          if (!matched) continue;
          let changed = false;
          if (p.frameErrorUrl) { p.frameErrorUrl = null; changed = true; }
          if (p.authLoginRedirect) { p.authLoginRedirect = false; changed = true; }
          if (!changed) continue;
          syncPanelVerificationIndicator(p);
          refreshPanelErrorOverlay(p);
          if (p.syncLoginForced) {
            sendPanelForceLoginBanner(p, true);
          }
        }
      });
    }

    if (typeof bridge.onChromeLoginSynced === 'function') {
      let chromeSyncReloadTimer = null;
      const pendingChromeSyncDomains = new Set();
      bridge.onChromeLoginSynced((payload) => {
        const domains = Array.isArray(payload?.domains) ? payload.domains.filter(Boolean).map((d) => String(d).toLowerCase()) : [];
        const activeSingleSync = pendingSinglePanelLoginSync;
        if (activeSingleSync) {
          const targetPanel = panels.find((p) => p && p.id === activeSingleSync.panelId);
          const targetDomains = activeSingleSync.hosts || [];
          const matchesSingle = !domains.length || !targetDomains.length || domains.some((d) => targetDomains.some((h) => h === d || h.endsWith('.' + d) || d.endsWith('.' + h)));
          if (targetPanel && matchesSingle) {
            if (activeSingleSync.timer) clearTimeout(activeSingleSync.timer);
            pendingSinglePanelLoginSync = null;
            clearSinglePanelSyncBusy(activeSingleSync.button);
            setPanelForceLoginBanner(targetPanel, false);
            reloadPanelIframe(targetPanel);
          }
        }
        for (const d of domains) pendingChromeSyncDomains.add(d);
        if (chromeSyncReloadTimer) clearTimeout(chromeSyncReloadTimer);
        chromeSyncReloadTimer = setTimeout(() => {
          chromeSyncReloadTimer = null;
          const batchDomains = Array.from(pendingChromeSyncDomains);
          pendingChromeSyncDomains.clear();
          if (!batchDomains.length) return;
          const hostMatches = (host, d) => host === d || host.endsWith('.' + d) || d.endsWith('.' + host);
          for (const p of panels) {
            if (!p) continue;
            const needsLoginRefresh = Boolean(
              p.loginRequired || p.frameErrorUrl || p.authLoginRedirect ||
              p.syncLoginForced || p.pageErrorActive || p.verificationRequired
            );
            if (!needsLoginRefresh) continue;
            // Never interrupt an answer that is currently streaming.
            if (p.responsePendingStartedAt) continue;
            const hosts = getProviderMatchHosts(p.providerId);
            if (!hosts.length) continue;
            const matched = batchDomains.some((d) => hosts.some((h) => hostMatches(h, d)));
            if (!matched) continue;
            setPanelForceLoginBanner(p, false);
            reloadPanelIframe(p);
          }
        }, 600);
      });
    }
  } catch (error) {
    console.warn('[Multi-Panel] Failed to wire native panel bridge:', error);
  }
  bindNativePanelGlobalEvents();
}

/**
 * Posts a message to a panel's provider page on each origin it may be on,
 * never to '*': a frame that navigated elsewhere receives nothing.
 */
function postToPanelFrame(panel, message) {
  const payload = getProviderDescriptor(panel.providerId)?.access === 'custom'
    ? { ...message, providerId: panel.providerId }
    : message;
  if (isNativePanel(panel)) {
    const bridge = getNativePanelBridge();
    if (bridge) {
      try {
        bridge.send(panel.id, payload).catch(() => {});
      } catch {
        // ignore
      }
    }
    return;
  }
  const target = panel?.iframe?.contentWindow;
  if (!target) {
    return;
  }
  // Post to every configured origin: a cached reported URL can outlive a
  // redirect (e.g. chatgpt.com <-> chat.openai.com), and the browser drops
  // copies whose target origin does not match the frame's current origin.
  getProviderFrameOrigins(panel.providerId).forEach((origin) => {
    target.postMessage(payload, origin);
  });
}

function supportsInPageNewChat(providerId) {
  return getProviderDescriptor(providerId)?.capabilities?.inPageNewChat !== false;
}

function supportsImageUpload(providerId) {
  return getProviderDescriptor(providerId)?.capabilities?.imageUpload !== false;
}

function postNewChatToPanel(panel, { reloadUrl = null } = {}) {
  if (!panel || isPanelPendingCleanupBlocked(panel)) {
    return;
  }

  customApiHostBridge?.abortPanelStream(panel.id);
  clearPanelResponsePending(panel.id);

  if (!supportsInPageNewChat(panel.providerId)) {
    reloadPanelIframe(panel, reloadUrl || getProviderFrameUrl(panel.providerId, panel));
    return;
  }

  if (!panel.iframe || !panel.iframe.contentWindow) {
    return;
  }

  postToPanelFrame(panel, {
    type: 'NEW_CHAT',
    providerMode: getPanelProviderMode(panel),
    context: 'multi-panel'
  });
}

function getProviderFrameUrl(providerId, panelOrAccountIndex = undefined) {
  const provider = getProviderById(providerId);
  if (!provider) {
    return '';
  }

  const descriptor = getProviderDescriptor(providerId);
  if (descriptor?.access === 'custom' && descriptor.customKind === 'api') {
    const separator = provider.url.includes('?') ? '&' : '?';
    return `${provider.url}${separator}theme=${encodeURIComponent(getResolvedHostTheme())}`;
  }

  if (isTemporaryChatModeEnabled && isUrlDrivenTemporaryChatProvider(providerId)) {
    return getTemporaryChatUrl(providerId);
  }

  const geminiAccountIndex = panelOrAccountIndex && typeof panelOrAccountIndex === 'object'
    ? getPanelGeminiAccountIndex(panelOrAccountIndex)
    : (panelOrAccountIndex !== undefined
      ? normalizeGeminiAccountIndex(panelOrAccountIndex)
      : currentGeminiAccountIndex);
  if (isGeminiProvider(providerId) && geminiAccountIndex !== null) {
    return getGeminiProviderUrl(geminiAccountIndex);
  }

  return isGoogleProvider(providerId)
    ? getGoogleProviderUrl(currentGoogleProviderMode)
    : provider.url;
}

function createProviderIconImage(provider, className = '') {
  const img = document.createElement('img');
  img.setAttribute('src', getThemeAwareProviderIcon(provider));
  img.setAttribute('alt', provider.name);
  if (className) {
    img.className = className;
  }
  img.dataset.providerId = provider.id;
  return img;
}

function createIconButtonWithMarkup(className, title, staticIconMarkup) {
  const button = document.createElement('button');
  button.className = className;
  button.title = title;
  button.innerHTML = staticIconMarkup;
  return button;
}

function createGoogleModeSelectElement(mode = currentGoogleProviderMode) {
  const normalizedMode = normalizeGoogleProviderMode(mode);
  const select = document.createElement('select');
  select.className = 'panel-google-mode-select';
  select.title = getLocalizedText('googleModeTitle', 'Google mode');

  const aiOption = document.createElement('option');
  aiOption.value = GOOGLE_PROVIDER_MODE_AI;
  aiOption.textContent = getLocalizedText('googleModeAi', 'AI Mode');
  if (normalizedMode === GOOGLE_PROVIDER_MODE_AI) {
    aiOption.selected = true;
  }

  const searchOption = document.createElement('option');
  searchOption.value = GOOGLE_PROVIDER_MODE_SEARCH;
  searchOption.textContent = getLocalizedText('googleModeSearch', 'Search');
  if (normalizedMode === GOOGLE_PROVIDER_MODE_SEARCH) {
    searchOption.selected = true;
  }

  select.append(aiOption, searchOption);
  select.value = normalizedMode;
  return select;
}

function fitPanelSelectWidth(select) {
  if (!(select instanceof HTMLSelectElement)) {
    return;
  }

  const selectedOption = select.options[select.selectedIndex];
  const text = selectedOption?.textContent || select.value || '';
  const sizingProbe = document.createElement('span');
  const computedStyle = window.getComputedStyle(select);

  sizingProbe.textContent = text;
  sizingProbe.style.position = 'absolute';
  sizingProbe.style.visibility = 'hidden';
  sizingProbe.style.whiteSpace = 'pre';
  sizingProbe.style.font = computedStyle.font;
  sizingProbe.style.fontSize = computedStyle.fontSize;
  sizingProbe.style.fontWeight = computedStyle.fontWeight;
  sizingProbe.style.letterSpacing = computedStyle.letterSpacing;

  document.body.appendChild(sizingProbe);
  const measuredWidth = Math.ceil(sizingProbe.getBoundingClientRect().width);
  sizingProbe.remove();

  const horizontalPadding = (parseFloat(computedStyle.paddingLeft) || 0) +
    (parseFloat(computedStyle.paddingRight) || 0);
  const horizontalBorder = (parseFloat(computedStyle.borderLeftWidth) || 0) +
    (parseFloat(computedStyle.borderRightWidth) || 0);
  const safetyAllowance = 6;

  select.style.width = `${Math.max(
    72,
    Math.ceil(measuredWidth + horizontalPadding + horizontalBorder + safetyAllowance)
  )}px`;
}

function createGeminiAccountSelectElement(accountIndex = currentGeminiAccountIndex) {
  const normalizedAccount = normalizeGeminiAccountIndex(accountIndex);
  const selectedValue = toGeminiAccountSelectValue(normalizedAccount);
  const select = document.createElement('select');
  select.className = 'panel-gemini-account-select';
  select.title = getLocalizedText('googleAccountTitle', 'Google account (/u/0, /u/1, …)');

  const optionIndices = GEMINI_ACCOUNT_OPTIONS.includes(normalizedAccount)
    ? GEMINI_ACCOUNT_OPTIONS
    : [...GEMINI_ACCOUNT_OPTIONS, normalizedAccount];

  optionIndices.forEach((candidate) => {
    const option = document.createElement('option');
    const optionValue = toGeminiAccountSelectValue(candidate);
    option.value = optionValue;
    option.textContent = getGeminiAccountOptionLabel(candidate);
    if (optionValue === selectedValue) {
      option.selected = true;
    }
    select.appendChild(option);
  });

  select.value = selectedValue;
  return select;
}

function isPanelMuted(panelId) {
  return mutedPanelIds.has(panelId);
}

function getActivePanels(panelList = panels) {
  return getActiveTargetPanels(panelList, mutedPanelIds);
}

async function loadMutedSlotsFromSession() {
  if (typeof chrome?.storage?.session?.get !== 'function') {
    return [];
  }
  try {
    const result = await chrome.storage.session.get(MULTI_PANEL_MUTED_SLOTS_KEY);
    return Array.isArray(result?.[MULTI_PANEL_MUTED_SLOTS_KEY])
      ? result[MULTI_PANEL_MUTED_SLOTS_KEY]
      : [];
  } catch {
    return [];
  }
}

async function persistMutedSlotsToSession() {
  if (typeof chrome?.storage?.session?.set !== 'function') {
    return;
  }
  try {
    const serialized = serializeMutedPanelSlots(panels, mutedPanelIds, getPanelGeminiAccountIndex);
    await chrome.storage.session.set({
      [MULTI_PANEL_MUTED_SLOTS_KEY]: serialized
    });
  } catch {
    // Gracefully ignore session storage errors when mocked or unavailable.
  }
}

function syncPanelMutedVisual(panelEl, panelId) {
  if (!panelEl) {
    return;
  }
  const muted = isPanelMuted(panelId);
  panelEl.classList.toggle('is-muted', muted);
  panelEl.dataset.muted = muted ? 'true' : 'false';

  const muteBtn = panelEl.querySelector('.mute-panel-btn');
  if (muteBtn) {
    const label = muted
      ? getLocalizedText('panelUnmuteTitle', 'Unmute panel (include in Send All & Share)')
      : getLocalizedText('panelMuteTitle', 'Mute panel (exclude from Send All & Share)');
    muteBtn.title = label;
    muteBtn.setAttribute('aria-label', label);
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.classList.toggle('active', muted);
    muteBtn.innerHTML = muted ? MUTE_MUTED_ICON_SVG : MUTE_ACTIVE_ICON_SVG;
  }

  const badgeEl = panelEl.querySelector('.panel-muted-badge');
  if (badgeEl) {
    badgeEl.hidden = !muted;
    if (muted) {
      badgeEl.textContent = getLocalizedText('panelMutedBadge', 'Muted');
    }
  }
}

function setPanelMuted(panelId, muted, { persist = true } = {}) {
  const panel = panels.find(p => p.id === panelId);
  if (!panel) {
    return;
  }

  const nextMuted = Boolean(muted);
  const changed = nextMuted ? !mutedPanelIds.has(panelId) : mutedPanelIds.has(panelId);
  if (nextMuted) {
    mutedPanelIds.add(panelId);
    clearPanelPendingSubmitState(panelId);
  } else {
    mutedPanelIds.delete(panelId);
  }

  // Keep remaining active panels' fill outcomes valid when muting/unmuting mid-cycle.
  if (fillOutcomeState && fillOutcomeState.outcomes instanceof Map) {
    const activeIds = getActivePanels(panels)
      .map(p => p.id)
      .filter(id => typeof id === 'string')
      .sort()
      .join('\u0000');
    fillOutcomeState.panelKey = activeIds;
  }

  const panelEl = document.getElementById(panelId);
  syncPanelMutedVisual(panelEl, panelId);
  updatePanelSelectors();
  updateActionButtons();

  if (persist && changed) {
    void persistMutedSlotsToSession();
  }
}

function togglePanelMuted(panelId) {
  setPanelMuted(panelId, !isPanelMuted(panelId));
}

function isAnyModalOrMenuOpen() {
  if (isCapturingSnapshot) {
    return true;
  }
  const modalIds = ['layout-modal', 'prompt-modal', 'prompt-editor-modal', 'variable-modal', 'share-modal'];
  for (const modalId of modalIds) {
    const modal = document.getElementById(modalId);
    if (modal && modal.style.display !== 'none') {
      return true;
    }
  }
  return Boolean(document.querySelector('.add-panel-menu, .provider-switcher-menu, [role="menu"]'));
}

function syncPanelMaximizeButton(panelEl, isMaximized) {
  const btn = panelEl?.querySelector('.maximize-panel-btn');
  if (!btn) {
    return;
  }
  const label = isMaximized
    ? getLocalizedText('panelRestoreTitle', 'Restore panel')
    : getLocalizedText('panelMaximizeTitle', 'Maximize panel');
  btn.title = label;
  btn.setAttribute('aria-label', label);
  btn.setAttribute('aria-pressed', isMaximized ? 'true' : 'false');
  btn.classList.toggle('active', isMaximized);
  btn.innerHTML = isMaximized ? RESTORE_ICON_SVG : MAXIMIZE_ICON_SVG;
}

function syncDragHandlesVisibility() {
  const canDrag = supportsMoveBefore() && panels.length > 1 && !maximizedPanelId;
  document.querySelectorAll('#panel-grid .panel-drag-handle').forEach((handle) => {
    handle.hidden = !canDrag;
    handle.disabled = !canDrag;
  });
}

function cancelActivePanelDrag() {
  if (!activePanelDrag) {
    return;
  }
  const { draggedEl, panelElements } = activePanelDrag;
  draggedEl?.classList.remove('is-dragging');
  panelElements?.forEach((el) => {
    el.classList.remove('is-drag-over-before', 'is-drag-over-after');
  });
  document.body.classList.remove('panel-reordering');
  activePanelDrag = null;
}

function maximizePanel(panelId) {
  const panelGrid = document.getElementById('panel-grid');
  const panel = panels.find(p => p.id === panelId);
  const panelEl = document.getElementById(panelId);
  if (!panelGrid || !panel || !panelEl) {
    return;
  }

  cancelActivePanelDrag();

  if (!maximizedPanelId) {
    preMaximizeScrollLeft = panelGrid.scrollLeft || 0;
    panelGrid.scrollLeft = 0;
    panelGridTrustedScrollLeft = 0;
  }

  maximizedPanelId = panelId;
  panelGrid.classList.add('has-maximized-panel');

  Array.from(panelGrid.querySelectorAll(':scope > .panel-item')).forEach((el) => {
    const isTarget = el.id === panelId;
    el.classList.toggle('is-maximized', isTarget);
    el.classList.toggle('is-maximize-sibling', !isTarget);
    el.inert = !isTarget;
    syncPanelMaximizeButton(el, isTarget);
  });

  syncDragHandlesVisibility();
  updatePanelFit(panel);
}

function restoreMaximizedPanel() {
  if (!maximizedPanelId) {
    return false;
  }
  const panelGrid = document.getElementById('panel-grid');
  maximizedPanelId = null;

  if (panelGrid) {
    panelGrid.classList.remove('has-maximized-panel');
    Array.from(panelGrid.querySelectorAll(':scope > .panel-item')).forEach((el) => {
      el.classList.remove('is-maximized', 'is-maximize-sibling');
      el.inert = false;
      syncPanelMaximizeButton(el, false);
    });
    panelGrid.scrollLeft = preMaximizeScrollLeft;
    panelGridTrustedScrollLeft = preMaximizeScrollLeft;
    updatePanelGridScrollTail();
  }
  preMaximizeScrollLeft = 0;
  syncDragHandlesVisibility();
  panelResizeController?.refresh?.();
  panels.forEach(updatePanelFit);
  return true;
}

function toggleMaximizePanel(panelId) {
  if (maximizedPanelId === panelId) {
    restoreMaximizedPanel();
  } else {
    maximizePanel(panelId);
  }
}

function reorderPanelByIndex(fromIndex, toIndex, { restoreFocusHandle = false } = {}) {
  if (!supportsMoveBefore() || maximizedPanelId) {
    return false;
  }
  const panelGrid = document.getElementById('panel-grid');
  if (!panelGrid) {
    return false;
  }

  const panelElements = Array.from(panelGrid.querySelectorAll(':scope > .panel-item'));
  if (!reorderPanelElementWithMoveBefore(panelGrid, panelElements, fromIndex, toIndex)) {
    return false;
  }

  const [movedPanel] = panels.splice(fromIndex, 1);
  panels.splice(toIndex, 0, movedPanel);

  updatePanelSelectors();
  panelResizeController?.refresh?.();
  void persistMutedSlotsToSession();
  void saveProviderConfiguration({ forceOrderMerge: true });

  if (restoreFocusHandle && movedPanel) {
    const nextHandle = document.getElementById(movedPanel.id)?.querySelector('.panel-drag-handle');
    nextHandle?.focus?.({ preventScroll: true });
  }
  return true;
}

let panelSelectorDragEndedAt = 0;
const PANEL_SELECTOR_VISIBLE_LIMIT = 10;
let panelSelectorsExpanded = false;

function removePanelSelectorGhosts() {
  document.querySelectorAll('.panel-selector-drag-ghost').forEach((el) => el.remove());
}

function bindPanelSelectorDrag(selectorEl, panelId) {
  if (!selectorEl || selectorEl.dataset.dragBound === 'true') {
    return;
  }
  selectorEl.dataset.dragBound = 'true';

  let dragState = null;

  const getChips = () => Array.from(document.querySelectorAll('#panel-selectors .panel-selector'));

  selectorEl.addEventListener('pointerdown', (event) => {
    if (
      event.button !== 0 ||
      !supportsMoveBefore() ||
      maximizedPanelId ||
      panels.length <= 1 ||
      event.target.closest('.remove-panel')
    ) {
      return;
    }
    const chips = getChips();
    const fromIndex = chips.findIndex((el) => el.dataset.panelId === panelId);
    if (fromIndex === -1) {
      return;
    }
    removePanelSelectorGhosts();
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      fromIndex,
      targetIndex: fromIndex,
      chips,
      rects: chips.map((el) => el.getBoundingClientRect()),
      active: false,
      ghost: null
    };
    window.addEventListener('pointermove', handleMove, true);
    window.addEventListener('pointerup', handleUp, true);
    window.addEventListener('pointercancel', handleCancel, true);
    window.addEventListener('blur', handleCancel);
  });

  const handleMove = (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }
    if (!dragState.active) {
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      if (Math.hypot(dx, dy) < 6) {
        return;
      }
      dragState.active = true;
      selectorEl.classList.add('is-dragging');
      document.body.classList.add('panel-reordering');

      const sourceRect = dragState.rects[dragState.fromIndex];
      const ghost = selectorEl.cloneNode(true);
      ghost.classList.remove('is-dragging');
      ghost.classList.add('panel-selector-drag-ghost');
      ghost.removeAttribute('data-panel-id');
      ghost.style.width = `${sourceRect.width}px`;
      ghost.style.height = `${sourceRect.height}px`;
      ghost.style.left = `${sourceRect.left}px`;
      ghost.style.top = `${sourceRect.top}px`;
      document.body.appendChild(ghost);
      dragState.ghost = ghost;

      try {
        selectorEl.setPointerCapture?.(event.pointerId);
      } catch {
        // Synthetic pointer events may not support capture.
      }
    }
    event.preventDefault();

    if (dragState.ghost) {
      const dx = event.clientX - dragState.startX;
      const dy = event.clientY - dragState.startY;
      dragState.ghost.style.transform = `translate(${dx}px, ${dy}px) scale(1.04)`;
    }

    const nearest = resolvePanelDropTargetIndex(
      dragState.rects,
      dragState.fromIndex,
      event.clientX,
      event.clientY
    );
    let targetIndex = nearest;
    if (nearest !== dragState.fromIndex) {
      const rect = dragState.rects[nearest];
      const beforeCenter = event.clientX < (rect.left + rect.right) / 2;
      if (beforeCenter) {
        targetIndex = nearest < dragState.fromIndex ? nearest : nearest - 1;
      } else {
        targetIndex = nearest < dragState.fromIndex ? nearest + 1 : nearest;
      }
      targetIndex = Math.max(0, Math.min(dragState.chips.length - 1, targetIndex));
    }
    dragState.targetIndex = targetIndex;
    dragState.chips.forEach((el, idx) => {
      el.classList.toggle(
        'is-selector-drop-before',
        targetIndex !== dragState.fromIndex && idx === targetIndex && targetIndex < dragState.fromIndex
      );
      el.classList.toggle(
        'is-selector-drop-after',
        targetIndex !== dragState.fromIndex && idx === targetIndex && targetIndex > dragState.fromIndex
      );
    });
  };

  const finishDrag = (commit) => {
    if (!dragState) {
      return;
    }
    const state = dragState;
    dragState = null;
    window.removeEventListener('pointermove', handleMove, true);
    window.removeEventListener('pointerup', handleUp, true);
    window.removeEventListener('pointercancel', handleCancel, true);
    window.removeEventListener('blur', handleCancel);
    if (!state.active) {
      removePanelSelectorGhosts();
      return;
    }
    selectorEl.classList.remove('is-dragging');
    if (state.ghost) {
      state.ghost.remove();
    }
    removePanelSelectorGhosts();
    state.chips.forEach((el) => {
      el.classList.remove('is-selector-drop-before', 'is-selector-drop-after');
    });
    document.body.classList.remove('panel-reordering');
    panelSelectorDragEndedAt = performance.now();
    if (commit && state.targetIndex !== state.fromIndex) {
      reorderPanelByIndex(state.fromIndex, state.targetIndex);
    }
  };

  const handleUp = () => finishDrag(true);
  const handleCancel = () => finishDrag(false);
}

function bindPanelDragHandle(handleEl, panelId) {
  if (!handleEl || handleEl.dataset.dragBound === 'true') {
    return;
  }
  handleEl.dataset.dragBound = 'true';

  const updateDropIndicator = (state, nextTargetIndex) => {
    state.panelElements.forEach((el, idx) => {
      el.classList.toggle(
        'is-drag-over-before',
        nextTargetIndex !== state.fromIndex && idx === nextTargetIndex && nextTargetIndex < state.fromIndex
      );
      el.classList.toggle(
        'is-drag-over-after',
        nextTargetIndex !== state.fromIndex && idx === nextTargetIndex && nextTargetIndex > state.fromIndex
      );
    });
    state.targetIndex = nextTargetIndex;
  };

  handleEl.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || !supportsMoveBefore() || maximizedPanelId || panels.length <= 1) {
      return;
    }
    const panelGrid = document.getElementById('panel-grid');
    if (!panelGrid) {
      return;
    }
    const panelElements = Array.from(panelGrid.querySelectorAll(':scope > .panel-item'));
    const fromIndex = panelElements.findIndex((el) => el.id === panelId);
    if (fromIndex === -1) {
      return;
    }

    event.preventDefault();
    handleEl.focus?.({ preventScroll: true });
    try {
      handleEl.setPointerCapture?.(event.pointerId);
    } catch {
      // Synthetic pointer events in unit tests may not support capture.
    }

    const draggedEl = panelElements[fromIndex];
    const panelRects = panelElements.map((el) => el.getBoundingClientRect());
    draggedEl.classList.add('is-dragging');
    document.body.classList.add('panel-reordering');

    activePanelDrag = {
      handleEl,
      pointerId: event.pointerId,
      panelId,
      draggedEl,
      panelElements,
      panelRects,
      fromIndex,
      targetIndex: fromIndex
    };
  });

  handleEl.addEventListener('pointermove', (event) => {
    if (!activePanelDrag || activePanelDrag.handleEl !== handleEl) {
      return;
    }
    const targetIndex = resolvePanelDropTargetIndex(
      activePanelDrag.panelRects,
      activePanelDrag.fromIndex,
      event.clientX,
      event.clientY
    );
    updateDropIndicator(activePanelDrag, targetIndex);
  });

  const finishDrag = (commit) => {
    if (!activePanelDrag || activePanelDrag.handleEl !== handleEl) {
      return;
    }
    const { fromIndex, targetIndex } = activePanelDrag;
    cancelActivePanelDrag();
    if (commit && targetIndex !== fromIndex) {
      reorderPanelByIndex(fromIndex, targetIndex);
    }
  };

  handleEl.addEventListener('pointerup', () => finishDrag(true));
  handleEl.addEventListener('pointercancel', () => finishDrag(false));
  handleEl.addEventListener('lostpointercapture', () => finishDrag(false));

  handleEl.addEventListener('keydown', (event) => {
    if (!supportsMoveBefore() || maximizedPanelId || panels.length <= 1) {
      return;
    }
    const delta = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[event.key];
    if (!delta) {
      return;
    }
    const currentIndex = panels.findIndex((p) => p.id === panelId);
    const nextIndex = currentIndex + delta;
    if (currentIndex === -1 || nextIndex < 0 || nextIndex >= panels.length) {
      return;
    }
    event.preventDefault();
    reorderPanelByIndex(currentIndex, nextIndex, { restoreFocusHandle: true });
  });
}

function populatePanelHeaderRight(
  headerRightEl,
  providerId,
  geminiAccountIndex = currentGeminiAccountIndex,
  panelId = null
) {
  const children = [];
  if (isGoogleProvider(providerId)) {
    children.push(createGoogleModeSelectElement());
  }

  const muted = panelId ? isPanelMuted(panelId) : false;
  const muteLabel = muted
    ? getLocalizedText('panelUnmuteTitle', 'Unmute panel (include in Send All & Share)')
    : getLocalizedText('panelMuteTitle', 'Mute panel (exclude from Send All & Share)');
  const muteBtn = createIconButtonWithMarkup(
    muted ? 'mute-panel-btn active' : 'mute-panel-btn',
    muteLabel,
    muted ? MUTE_MUTED_ICON_SVG : MUTE_ACTIVE_ICON_SVG
  );
  muteBtn.type = 'button';
  muteBtn.setAttribute('aria-label', muteLabel);
  muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
  children.push(muteBtn);

  const maximized = Boolean(panelId && maximizedPanelId === panelId);
  const maximizeLabel = maximized
    ? getLocalizedText('panelRestoreTitle', 'Restore panel')
    : getLocalizedText('panelMaximizeTitle', 'Maximize panel');
  const maximizeBtn = createIconButtonWithMarkup(
    maximized ? 'maximize-panel-btn active' : 'maximize-panel-btn',
    maximizeLabel,
    maximized ? RESTORE_ICON_SVG : MAXIMIZE_ICON_SVG
  );
  maximizeBtn.type = 'button';
  maximizeBtn.setAttribute('aria-label', maximizeLabel);
  maximizeBtn.setAttribute('aria-pressed', maximized ? 'true' : 'false');
  children.push(maximizeBtn);

  const descriptor = getProviderDescriptor(providerId);
  if (descriptor?.topLevelUrl !== null) {
    children.push(
      createIconButtonWithMarkup(
        'open-provider-top-level-btn',
        getLocalizedText('openProviderTopLevelTitle', 'Open in new tab'),
        '<span class="material-symbols-outlined">open_in_new</span>'
      )
    );
  }
  children.push(
    createIconButtonWithMarkup(
      'sync-login-panel-btn',
      getLocalizedText('btnSyncLoginPanelTitle', '同步登录信息'),
      SYNC_LOGIN_ICON_SVG
    ),
    createIconButtonWithMarkup(
      'refresh-panel-btn',
      getLocalizedText('btnRefreshPanelTitle', 'Refresh'),
      '<span class="material-symbols-outlined">refresh</span>'
    ),
    createIconButtonWithMarkup(
      'switch-provider-btn',
      getLocalizedText('btnSwitchProviderTitle', 'Switch Provider'),
      '<span class="material-symbols-outlined">swap_horiz</span>'
    )
  );
  headerRightEl.replaceChildren(...children);
}

function syncGoogleModeControls() {
  document.querySelectorAll('.panel-google-mode-select').forEach((select) => {
    if (select.value !== currentGoogleProviderMode) {
      select.value = currentGoogleProviderMode;
    }
    fitPanelSelectWidth(select);
  });
}

function syncPanelGeminiAccountControl(panel) {
  if (!panel || !isGeminiProvider(panel.providerId)) {
    return;
  }
  const panelEl = document.getElementById(panel.id);
  const select = panelEl?.querySelector('.panel-gemini-account-select');
  if (!select) {
    return;
  }

  const accountIndex = getPanelGeminiAccountIndex(panel);
  const expectedValue = toGeminiAccountSelectValue(accountIndex);
  if (
    expectedValue !== '' &&
    !Array.from(select.options).some((opt) => opt.value === expectedValue)
  ) {
    const extraOption = document.createElement('option');
    extraOption.value = expectedValue;
    extraOption.textContent = getGeminiAccountOptionLabel(accountIndex);
    select.appendChild(extraOption);
  }
  if (select.value !== expectedValue) {
    select.value = expectedValue;
  }
  fitPanelSelectWidth(select);
}

function renderPanelLoadingContent(loadingEl, provider, messageText) {
  const icon = createProviderIconImage(provider, 'loading-icon');
  const textSpan = document.createElement('span');
  textSpan.className = 'loading-text';
  textSpan.textContent = messageText;
  loadingEl.replaceChildren(icon, textSpan);
}

function showPanelLoadingState(panelEl, provider) {
  const loadingEl = panelEl.querySelector('.panel-loading');
  if (!loadingEl || !provider) {
    return;
  }

  delete loadingEl.dataset.blockedReason;
  loadingEl.classList.remove('hidden');
  renderPanelLoadingContent(loadingEl, provider, getLocalizedText('panelLoadingProvider', 'Loading $1...', [provider.name]));
}

function showPanelPendingCleanupBlockedState(panelEl, provider) {
  const loadingEl = panelEl?.querySelector('.panel-loading');
  if (!loadingEl || !provider) {
    return;
  }

  loadingEl.classList.remove('hidden');
  loadingEl.dataset.blockedReason = 'pending-cookie-cleanup';
  renderPanelLoadingContent(
    loadingEl,
    provider,
    `Failed to clear previous ${provider.name} session cookies. Refresh panel to retry.`
  );
}

function isPanelPendingCleanupBlocked(panel) {
  return Boolean(panel && (panel.pendingCookieCleanupBlocked === true || panel.state === 'blocked'));
}

function shouldKeepPanelPendingCleanupBlocked(providerId, syncResult, { wasBlocked = false } = {}) {
  if (hasPendingEmbeddedCookieCleanupForProvider(providerId, syncResult)) {
    return true;
  }
  if (!wasBlocked) {
    return false;
  }
  return !syncResult || typeof syncResult !== 'object' || syncResult.ok !== true;
}

function setPanelPendingCleanupBlocked(panel, panelEl = document.getElementById(panel?.id)) {
  if (!panel) {
    return;
  }
  panel.pendingCookieCleanupBlocked = true;
  panel.state = 'blocked';
  loadingPanelIds.delete(panel.id);
  const provider = getProviderById(panel.providerId);
  if (panelEl && provider) {
    showPanelPendingCleanupBlockedState(panelEl, provider);
  }
}

function clearPanelPendingCleanupBlocked(panel) {
  if (!panel) {
    return;
  }
  panel.pendingCookieCleanupBlocked = false;
  if (panel.state === 'blocked') {
    panel.state = 'loading';
  }
}

async function reloadPanelIframe(panel, overrideUrl = null, { isRecoveryReload = false, _perplexityReady = false } = {}) {
  customApiHostBridge?.abortPanelStream(panel.id);
  const panelEl = document.getElementById(panel.id);
  const provider = getProviderById(panel.providerId);
  if (!panelEl || !provider) {
    return;
  }

  if (isPanelPendingCleanupBlocked(panel)) {
    setPanelPendingCleanupBlocked(panel, panelEl);
    return;
  }

  const iframe = panelEl.querySelector('iframe');
  if (!iframe) {
    return;
  }

  clearPanelPendingSubmitState(panel.id);
  clearPanelResponsePending(panel.id);

  panel.verificationRequired = false;
  panel.captchaRequired = false;
  panel.frameErrorUrl = null;
  panel.authLoginRedirect = false;
  panel.loginRequired = false;
  panel.pageErrorActive = false;
  panel.sendError = null;
  syncPanelVerificationIndicator(panel, false);
  updatePanelErrorButton();

  const nextUrl = overrideUrl || getProviderFrameUrl(panel.providerId, panel);
  clearPanelLoginBannerTimers(panel);
  const bannerToken = nextPanelLoginBannerToken(panel);
  removePanelForceLoginOverlay(panel);
  if (panel.syncLoginForced) {
    panel._loginBannerTimers = [];
    [1800, 4200].forEach((delay) => {
      const timer = setTimeout(() => {
        if (panel._loginBannerToken !== bannerToken || !panel.syncLoginForced || panels.indexOf(panel) === -1) return;
        if (!isNativePanel(panel) && isPanelOnErrorFrame(panel)) {
          ensurePanelForceLoginOverlay(panel);
          return;
        }
        sendPanelForceLoginBanner(panel, true);
      }, delay);
      panel._loginBannerTimers.push(timer);
    });
  }
  showPanelLoadingState(panelEl, provider);
  loadingPanelIds.add(panel.id);
  panel.state = 'loading';
  panel.currentUrl = null;
  panel.lastReportedAllowedUrl = null;
  panel.iframe = iframe;
  customSwRecoveryController?.notifyNavigationStart(panel, nextUrl, { isRecoveryReload });

  if (isNativePanel(panel)) {
    const bridge = getNativePanelBridge();
    if (bridge) {
      panel.nativeLoaded = false;
      if (!panel.nativeAttached) {
        await attachNativePanelView(panel, nextUrl);
      } else {
        try {
          bridge.reload(panel.id, nextUrl).catch(() => {});
        } catch {
          // ignore
        }
      }
    }
    return;
  }

  if (panel.providerId === PERPLEXITY_PROVIDER_ID && perplexityEmbedRecovery && !_perplexityReady) {
    const token = perplexityEmbedRecovery.notifyNavigationStart(panel, nextUrl);
    await perplexityEmbedRecovery.prepareForNavigation(token, true);
    if (!perplexityEmbedRecovery.isNavTokenCurrent(token)) return;
    await reloadPanelIframe(panel, nextUrl, { isRecoveryReload, _perplexityReady: true });
    return;
  }

  iframe.src = nextUrl;
}

async function openProviderTopLevel(panel) {
  const provider = getProviderById(panel?.providerId);
  if (!provider) {
    return;
  }

  const url = getProviderOpenUrl(
    provider,
    panel.currentUrl || panel.lastReportedAllowedUrl || null,
    getPanelProviderMode(panel),
    {
      geminiAccountIndex: getPanelGeminiAccountIndex(panel)
    }
  );

  try {
    if (window.__ikunNativePanelBridge?.openInChrome) {
      await window.__ikunNativePanelBridge.openInChrome(url);
      return;
    }
    if (typeof chrome !== 'undefined' && chrome.tabs?.create) {
      await chrome.tabs.create({ url });
      return;
    }

    window.open(url, '_blank', 'noopener');
  } catch (error) {
    console.error('Failed to open provider tab:', error);
  }
}

function bindPanelHeaderActions(panelId) {
  const panel = panels.find(p => p.id === panelId);
  const panelEl = document.getElementById(panelId);
  if (!panel || !panelEl) {
    return;
  }

  const muteBtn = panelEl.querySelector('.mute-panel-btn');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      togglePanelMuted(panelId);
    });
  }

  const maximizeBtn = panelEl.querySelector('.maximize-panel-btn');
  if (maximizeBtn) {
    maximizeBtn.addEventListener('click', () => {
      toggleMaximizePanel(panelId);
    });
  }

  const openTopLevelBtn = panelEl.querySelector('.open-provider-top-level-btn');
  if (openTopLevelBtn) {
    openTopLevelBtn.addEventListener('click', () => {
      openProviderTopLevel(panel);
    });
  }

  const syncLoginBtn = panelEl.querySelector('.sync-login-panel-btn');
  if (syncLoginBtn) {
    syncLoginBtn.addEventListener('click', () => {
      syncSinglePanelLoginInfo(panelId, syncLoginBtn);
    });
  }

  const refreshBtn = panelEl.querySelector('.refresh-panel-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', async () => {
      const targetProviderId = panel.providerId;
      if (requiresEmbeddedFrameCookieSync(targetProviderId)) {
        const cookieSyncResult = await requestEmbeddedFrameCookieSync();
        if (panel.providerId !== targetProviderId || !panels.includes(panel)) {
          return;
        }
        const wasBlocked = isPanelPendingCleanupBlocked(panel);
        if (shouldKeepPanelPendingCleanupBlocked(targetProviderId, cookieSyncResult, { wasBlocked })) {
          setPanelPendingCleanupBlocked(panel, panelEl);
          return;
        }
        clearPanelPendingCleanupBlocked(panel);
      } else if (isPanelPendingCleanupBlocked(panel)) {
        clearPanelPendingCleanupBlocked(panel);
      }
      reloadPanelIframe(panel);
    });
  }

  const switchBtn = panelEl.querySelector('.switch-provider-btn');
  if (switchBtn) {
    switchBtn.setAttribute('aria-haspopup', 'menu');
    switchBtn.setAttribute('aria-expanded', 'false');
    switchBtn.addEventListener('click', () => {
      showProviderSwitcher(panelId);
    });
    switchBtn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' && !document.querySelector('.provider-switcher-menu')) {
        event.preventDefault();
        showProviderSwitcher(panelId);
      }
    });
  }

  const googleModeSelect = panelEl.querySelector('.panel-google-mode-select');
  if (googleModeSelect) {
    fitPanelSelectWidth(googleModeSelect);
    googleModeSelect.addEventListener('click', (event) => {
      event.stopPropagation();
    });
    googleModeSelect.addEventListener('mousedown', (event) => {
      event.stopPropagation();
    });
    googleModeSelect.addEventListener('change', async (event) => {
      fitPanelSelectWidth(event.target);
      await updateGoogleProviderMode(event.target.value, { persist: true, reloadPanels: true });
    });
  }

  const geminiAccountSelect = panelEl.querySelector('.panel-gemini-account-select');
  if (geminiAccountSelect) {
    fitPanelSelectWidth(geminiAccountSelect);
    geminiAccountSelect.addEventListener('click', (event) => {
      event.stopPropagation();
    });
    geminiAccountSelect.addEventListener('mousedown', (event) => {
      event.stopPropagation();
    });
    geminiAccountSelect.addEventListener('change', async (event) => {
      fitPanelSelectWidth(event.target);
      await updatePanelGeminiAccountIndex(panel, event.target.value, {
        persist: true,
        reloadPanel: true
      });
    });
  }
}

async function updateGoogleProviderMode(mode, { persist = false, reloadPanels = false } = {}) {
  const normalizedMode = normalizeGoogleProviderMode(mode);
  const modeChanged = currentGoogleProviderMode !== normalizedMode;
  currentGoogleProviderMode = normalizedMode;
  syncGoogleModeControls();

  if (reloadPanels && modeChanged) {
    panels
      .filter(panel => isGoogleProvider(panel.providerId))
      .forEach(panel => reloadPanelIframe(panel));
  }

  if (persist) {
    await saveSetting('googleProviderMode', normalizedMode);
  }
}

async function updatePanelGeminiAccountIndex(
  panel,
  accountIndex,
  { persist = false, reloadPanel = false } = {}
) {
  const normalizedAccount = normalizeGeminiAccountIndex(accountIndex);
  const previousPanelAccount = getPanelGeminiAccountIndex(panel);
  const panelAccountChanged = previousPanelAccount !== normalizedAccount;

  if (panel && isGeminiProvider(panel.providerId)) {
    panel.geminiAccountIndex = normalizedAccount;
    syncPanelGeminiAccountControl(panel);
    if (panelAccountChanged && isPanelMuted(panel.id)) {
      void persistMutedSlotsToSession();
    }
  }
  currentGeminiAccountIndex = normalizedAccount;

  if (reloadPanel && panelAccountChanged && panel) {
    reloadPanelIframe(panel);
  }

  if (persist) {
    await saveSetting('geminiAccountIndex', normalizedAccount);
    if (panel && panels.includes(panel)) {
      await saveProviderConfiguration();
    }
  }
}

function registerStorageChangeListener() {
  if (!chrome?.storage?.onChanged?.addListener) {
    return;
  }

  subscribeCustomProvidersChanged((result) => {
    if (!result?.ok) {
      return;
    }

    const staleCustomPanelIds = panels
      .filter((panel) => isCustomProviderId(panel.providerId) && !hasProviderDescriptor(panel.providerId))
      .map((panel) => panel.id);
    for (const stalePanelId of staleCustomPanelIds) {
      removePanel(stalePanelId, { saveConfig: false });
    }

    for (const panel of panels) {
      if (!isCustomProviderId(panel.providerId)) {
        continue;
      }
      const descriptor = getProviderDescriptor(panel.providerId);
      const provider = getProviderById(panel.providerId);
      const panelEl = document.getElementById(panel.id);
      if (!descriptor || !provider || !panelEl) {
        continue;
      }
      const headerLeft = panelEl.querySelector('.panel-header-left');
      const headerIcon = headerLeft?.querySelector('img');
      const headerName = headerLeft?.querySelector('.panel-provider-name');
      if (headerIcon) {
        headerIcon.setAttribute('alt', provider.name);
      }
      if (headerLeft && headerName) {
        headerName.textContent = provider.name;
        syncPanelCustomOriginBadge(panelEl, headerLeft, headerName, panel.providerId);
      }
      if (isPanelPendingCleanupBlocked(panel)) {
        setPanelPendingCleanupBlocked(panel, panelEl);
      } else if (descriptor.customKind !== 'api' && panel.iframe) {
        const nextFrameUrl = getProviderFrameUrl(panel.providerId);
        if (panel.iframe.getAttribute('src') !== nextFrameUrl) {
          reloadPanelIframe(panel, nextFrameUrl);
        }
      }
    }

    customApiHostBridge?.syncPanelsMetadata();
    updatePanelSelectors();
    refreshThemeAwareProviderIcons();

    if (document.querySelector('.add-panel-menu')) {
      dismissExistingDropdownMenus('.add-panel-menu');
      showAddPanelMenu().catch((error) => {
        console.error('Error refreshing add-panel menu:', error);
      });
    }
    if (document.querySelector('.provider-switcher-menu')) {
      dismissExistingDropdownMenus('.provider-switcher-menu');
    }
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'sync' && areaName !== 'local') {
      return;
    }

    if (changes.googleProviderMode?.newValue) {
      const nextMode = normalizeGoogleProviderMode(changes.googleProviderMode.newValue);
      if (nextMode === currentGoogleProviderMode) {
        syncGoogleModeControls();
      } else {
        updateGoogleProviderMode(nextMode, { reloadPanels: true }).catch((error) => {
          console.error('Error syncing Google provider mode:', error);
        });
      }
    }

    if ('geminiAccountIndex' in changes) {
      currentGeminiAccountIndex = normalizeGeminiAccountIndex(
        changes.geminiAccountIndex?.newValue
      );
    }

    // Settings page changes update an already-open multi-panel window live.
    if (areaName === 'local' && 'panelRowColumnWidth' in changes && panelResizeController) {
      const rowColumns = getRowLayoutColumns();
      if (rowColumns > 1) {
        const stored = Number(changes.panelRowColumnWidth?.newValue);
        const nextWidth = Number.isFinite(stored) && stored > 0
          ? stored
          : DEFAULT_ROW_COLUMN_WIDTH;
        const nextCount = getRowColumnPanelCountForWidth(nextWidth, rowColumns);
        const currentCount = panelResizeController.getRowColumnPanelCount?.();
        if (nextCount !== currentCount) {
          applyRowColumnCountFromSlider(nextCount);
          syncLayoutWidthControl();
          panels.forEach(updatePanelFit);
        }
      }
    }

    if (areaName === 'sync') {
      if ('language' in changes) {
        applyLanguageChangeFromStorage(changes.language ? changes.language.newValue : null);
      }
      if ('multiPanelSlots' in changes) {
        const nextRawSlots = changes.multiPanelSlots?.newValue;
        if (Array.isArray(nextRawSlots)) {
          applyExternalMultiPanelSlotsOrder(nextRawSlots);
        } else if (nextRawSlots === null && lastWrittenSlotsSignature !== '') {
          lastWrittenSlotsSignature = '';
          hasExternalOrderChange = true;
        }
      } else if ('providerOrder' in changes) {
        const nextOrder = changes.providerOrder?.newValue;
        const nextOrderSignature = Array.isArray(nextOrder) ? JSON.stringify(nextOrder) : '';
        if (nextOrderSignature !== lastWrittenProviderOrderSignature) {
          lastWrittenProviderOrderSignature = nextOrderSignature;
          hasExternalOrderChange = true;
        }
      }
    }
  });
}

function serializeSlotsSignature(slots) {
  if (!Array.isArray(slots)) {
    return '';
  }
  return JSON.stringify(
    slots.map((slot) =>
      slot.accountIndex !== undefined
        ? `${slot.providerId}:${slot.accountIndex}`
        : slot.providerId
    )
  );
}

function getSlotMatchKey(providerId, accountIndex) {
  if (isGeminiProvider(providerId)) {
    const normalized = normalizeGeminiAccountIndex(accountIndex);
    return `${providerId}:${normalized === null ? '' : normalized}`;
  }
  return providerId;
}

function applyExternalMultiPanelSlotsOrder(rawSlots) {
  const normalizedSlots = normalizeMultiPanelSlots(rawSlots);
  if (!normalizedSlots) {
    return false;
  }

  const signature = serializeSlotsSignature(normalizedSlots);
  if (signature === lastWrittenSlotsSignature) {
    return true;
  }
  lastWrittenSlotsSignature = signature;

  if (panels.length <= 1 || !supportsMoveBefore() || maximizedPanelId || activePanelDrag) {
    hasExternalOrderChange = true;
    return false;
  }

  const remainingByKey = new Map();
  for (const panel of panels) {
    const key = getSlotMatchKey(panel.providerId, getPanelGeminiAccountIndex(panel));
    if (!remainingByKey.has(key)) {
      remainingByKey.set(key, []);
    }
    remainingByKey.get(key).push(panel);
  }

  const reorderedPanels = [];
  for (const slot of normalizedSlots) {
    const key = getSlotMatchKey(slot.providerId, slot.accountIndex);
    const queue = remainingByKey.get(key);
    if (queue && queue.length > 0) {
      reorderedPanels.push(queue.shift());
    }
  }

  if (reorderedPanels.length !== panels.length) {
    hasExternalOrderChange = true;
    return false;
  }

  const orderChanged = reorderedPanels.some((panel, idx) => panels[idx]?.id !== panel.id);
  if (!orderChanged) {
    hasExternalOrderChange = false;
    return true;
  }

  const panelGrid = document.getElementById('panel-grid');
  if (!panelGrid) {
    hasExternalOrderChange = true;
    return false;
  }

  for (let targetIdx = 0; targetIdx < reorderedPanels.length; targetIdx += 1) {
    const desiredPanel = reorderedPanels[targetIdx];
    const desiredEl = document.getElementById(desiredPanel.id);
    const currentElements = Array.from(panelGrid.querySelectorAll(':scope > .panel-item'));
    const currentIdx = currentElements.findIndex((el) => el.id === desiredPanel.id);
    if (!desiredEl || currentIdx === -1) {
      hasExternalOrderChange = true;
      return false;
    }
    if (currentIdx !== targetIdx) {
      panelGrid.moveBefore(desiredEl, currentElements[targetIdx] || null);
    }
  }

  panels = reorderedPanels;
  hasExternalOrderChange = false;
  updatePanelSelectors();
  panelResizeController?.refresh?.();
  void persistMutedSlotsToSession();
  return true;
}

function cancelUnifiedInputFocusRestore() {
  focusRestoreGeneration += 1;
  newChatFocusRestoreTimerIds.forEach(timerId => clearTimeout(timerId));
  newChatFocusRestoreTimerIds = [];
  isRestoringFocusAfterNewChat = false;
}

function cancelUnifiedInputFocusRestoreAfterSend() {
  focusRestoreGeneration += 1;
  sendFocusRestoreTimerIds.forEach(timerId => clearTimeout(timerId));
  sendFocusRestoreTimerIds = [];
  sendFocusBusyDetectionTimeoutIds.forEach(timerId => clearTimeout(timerId));
  sendFocusBusyDetectionTimeoutIds.clear();
  sendFocusHardTimeoutIds.forEach(timerId => clearTimeout(timerId));
  sendFocusHardTimeoutIds.clear();
  sendFocusActivePanelIds.clear();
  sendFocusFillingPanelIds.clear();
  activeSendFocusRequestId = null;
  isRestoringFocusAfterSend = false;
}

function setTemporaryChatButtonDisabled(disabled) {
  const temporaryChatBtn = document.getElementById('temporary-chat-btn');
  if (temporaryChatBtn) {
    temporaryChatBtn.disabled = disabled;
  }
}

function updateTemporaryChatButtonState() {
  const temporaryChatBtn = document.getElementById('temporary-chat-btn');
  if (!temporaryChatBtn) {
    return;
  }

  temporaryChatBtn.classList.toggle('active', isTemporaryChatModeEnabled);
  temporaryChatBtn.setAttribute('aria-pressed', isTemporaryChatModeEnabled ? 'true' : 'false');
}

function setTemporaryChatModeEnabled(enabled) {
  isTemporaryChatModeEnabled = Boolean(enabled);
  updateTemporaryChatButtonState();
}

function clearTemporaryChatButtonRestoreTimer() {
  if (typeof tempChatButtonRestoreTimerId === 'number') {
    clearTimeout(tempChatButtonRestoreTimerId);
  }
  tempChatButtonRestoreTimerId = null;
}

function scheduleTemporaryChatButtonRestore(delay = 1000) {
  clearTemporaryChatButtonRestoreTimer();
  tempChatButtonRestoreTimerId = setTimeout(() => {
    tempChatButtonRestoreTimerId = null;
    setTemporaryChatButtonDisabled(false);
  }, delay);
}

function clearTemporaryChatRetriesForPanel(panelId) {
  const timerIds = tempChatRetryTimerIds.get(panelId) || [];
  timerIds.forEach(timerId => clearTimeout(timerId));
  tempChatRetryTimerIds.delete(panelId);
}

function cancelTemporaryChatActivation({ restoreButton = true } = {}) {
  tempChatRetryTimerIds.forEach((timerIds) => {
    timerIds.forEach(timerId => clearTimeout(timerId));
  });
  tempChatRetryTimerIds.clear();
  tempChatPendingPanelIds.clear();
  clearTemporaryChatButtonRestoreTimer();

  if (typeof tempChatCleanupTimerId === 'number') {
    clearTimeout(tempChatCleanupTimerId);
  }
  tempChatCleanupTimerId = null;

  if (restoreButton) {
    setTemporaryChatButtonDisabled(false);
  }
}

function clearTemporaryChatDeactivationRetriesForPanel(panelId) {
  const timerIds = tempChatDeactivationRetryTimerIds.get(panelId) || [];
  timerIds.forEach(timerId => clearTimeout(timerId));
  tempChatDeactivationRetryTimerIds.delete(panelId);
}

function cancelTemporaryChatDeactivation() {
  tempChatDeactivationRetryTimerIds.forEach((timerIds) => {
    timerIds.forEach(timerId => clearTimeout(timerId));
  });
  tempChatDeactivationRetryTimerIds.clear();
  tempChatDeactivationPendingPanelIds.clear();

  if (typeof tempChatDeactivationCleanupTimerId === 'number') {
    clearTimeout(tempChatDeactivationCleanupTimerId);
  }
  tempChatDeactivationCleanupTimerId = null;
}

function startTemporaryChatDeactivationCycle() {
  cancelTemporaryChatDeactivation();
  tempChatDeactivationCleanupTimerId = setTimeout(() => {
    cancelTemporaryChatDeactivation();
  }, TEMP_CHAT_OPERATION_TIMEOUT_MS);
}

function startTemporaryChatDeactivationForPanel(panel) {
  if (
    !panel ||
    !isCustomWebProvider(panel.providerId) ||
    !tempChatDeactivationPendingPanelIds.has(panel.id) ||
    !panel.iframe ||
    !panel.iframe.contentWindow
  ) {
    return;
  }

  clearTemporaryChatDeactivationRetriesForPanel(panel.id);
  CUSTOM_TEMP_CHAT_RETRY_DELAYS.forEach(delay =>
    scheduleTemporaryChatDeactivationRetry(panel, delay)
  );
}

function startTemporaryChatActivationForPanel(panel) {
  if (!panel || !requiresTemporaryChatActivationRetry(panel.providerId) || !panel.iframe || !panel.iframe.contentWindow) {
    return;
  }

  clearTemporaryChatRetriesForPanel(panel.id);
  tempChatPendingPanelIds.add(panel.id);
  const retryDelays = isCustomWebProvider(panel.providerId)
    ? CUSTOM_TEMP_CHAT_RETRY_DELAYS
    : TEMP_CHAT_RETRY_DELAYS;
  retryDelays.forEach(delay => scheduleTemporaryChatRetry(panel, delay));
}

function startTemporaryChatActivationCycle() {
  cancelTemporaryChatActivation({ restoreButton: false });
  setTemporaryChatButtonDisabled(true);
  scheduleTemporaryChatButtonRestore();
  tempChatCleanupTimerId = setTimeout(() => {
    cancelTemporaryChatActivation();
  }, TEMP_CHAT_OPERATION_TIMEOUT_MS);
}

function startFreshChatForPanel(panel, options = {}) {
  const preferInPageNewChat = options.preferInPageNewChat === true;

  if (!panel || isPanelPendingCleanupBlocked(panel)) {
    return;
  }
  clearPanelResponsePending(panel.id);

  if (!supportsInPageNewChat(panel.providerId)) {
    reloadPanelIframe(panel, getProviderFrameUrl(panel.providerId, panel));
    return;
  }

  if (!isTemporaryChatModeEnabled) {
    postNewChatToPanel(panel);
    return;
  }

  if (requiresTemporaryChatActivationRetry(panel.providerId) && !isUrlDrivenTemporaryChatProvider(panel.providerId)) {
    postNewChatToPanel(panel);
    startTemporaryChatActivationForPanel(panel);
    return;
  }

  if (panel.providerId === 'grok' && preferInPageNewChat) {
    postNewChatToPanel(panel);
    startTemporaryChatActivationForPanel(panel);
    return;
  }

  if (isUrlDrivenTemporaryChatProvider(panel.providerId)) {
    reloadPanelIframe(panel, getTemporaryChatUrl(panel.providerId));
    return;
  }

  postNewChatToPanel(panel);
}

function isUnifiedInputOrNewChatControl(target) {
  if (!(target instanceof Element)) {
    return false;
  }

  return Boolean(target.closest('#unified-input, #new-chat-btn, #temporary-chat-btn'));
}

function isUnifiedInputOrSendControl(target) {
  if (!(target instanceof Element)) {
    return false;
  }

  return Boolean(target.closest('#unified-input, #send-all-btn'));
}

function restoreUnifiedInputFocusAfterNewChat() {
  cancelUnifiedInputFocusRestore();
  isRestoringFocusAfterNewChat = true;

  const restoreDelays = [0, 80, 200, 400, 800, 1000, 1200, 1500];
  restoreDelays.forEach((delay, index) => {
    const timerId = setTimeout(() => {
      if (!isRestoringFocusAfterNewChat) {
        return;
      }

      if (index === restoreDelays.length - 1) {
        cancelUnifiedInputFocusRestore();
      }

      focusUnifiedInput({ force: true });
    }, delay);

    newChatFocusRestoreTimerIds.push(timerId);
  });
}

function createSendFocusRequestId() {
  sendFocusRequestCounter += 1;
  return `send-focus-${Date.now()}-${sendFocusRequestCounter}`;
}

function clearSendFocusProviderTimeout(timeoutMap, panelId) {
  const timerId = timeoutMap.get(panelId);
  if (typeof timerId === 'number') {
    clearTimeout(timerId);
  }
  timeoutMap.delete(panelId);
}

function maybeStopSendFocusRestore() {
  if (sendFocusRestoreTimerIds.length > 0) {
    return;
  }

  if (sendFocusActivePanelIds.size > 0 || sendFocusFillingPanelIds.size > 0) {
    return;
  }

  cancelUnifiedInputFocusRestoreAfterSend();
}

function getSendFocusTrackedPanelsWithFrames() {
  return panels.filter(panel => (
    isSendFocusTrackedProvider(panel.providerId) &&
    panel.iframe &&
    panel.iframe.contentWindow
  ));
}

function scheduleChatgptBusyDetectionTimeout(panel, requestId) {
  clearSendFocusProviderTimeout(sendFocusBusyDetectionTimeoutIds, panel.id);

  const timerId = setTimeout(() => {
    if (activeSendFocusRequestId !== requestId) {
      return;
    }

    sendFocusBusyDetectionTimeoutIds.delete(panel.id);
  }, SEND_FOCUS_NO_BUSY_TIMEOUT_MS);

  sendFocusBusyDetectionTimeoutIds.set(panel.id, timerId);
}

function scheduleChatgptHardTimeout(panelId, requestId) {
  clearSendFocusProviderTimeout(sendFocusHardTimeoutIds, panelId);

  const timerId = setTimeout(() => {
    if (activeSendFocusRequestId !== requestId) {
      return;
    }

    console.warn('[Multi-Panel] Releasing send focus protection after ChatGPT hard timeout:', panelId);
    sendFocusActivePanelIds.delete(panelId);
    sendFocusHardTimeoutIds.delete(panelId);
    maybeStopSendFocusRestore();
  }, SEND_FOCUS_HARD_TIMEOUT_MS);

  sendFocusHardTimeoutIds.set(panelId, timerId);
}

function handleSendFocusProviderBusy(panel, requestId) {
  if (activeSendFocusRequestId !== requestId) {
    return;
  }

  clearSendFocusProviderTimeout(sendFocusBusyDetectionTimeoutIds, panel.id);
  sendFocusActivePanelIds.add(panel.id);
  isRestoringFocusAfterSend = true;
  scheduleChatgptHardTimeout(panel.id, requestId);
  focusUnifiedInput({ force: true });
}

function handleSendFocusProviderIdle(panel, requestId) {
  if (activeSendFocusRequestId !== requestId) {
    return;
  }

  clearSendFocusProviderTimeout(sendFocusBusyDetectionTimeoutIds, panel.id);
  clearSendFocusProviderTimeout(sendFocusHardTimeoutIds, panel.id);
  sendFocusActivePanelIds.delete(panel.id);
  maybeStopSendFocusRestore();
}

function restoreUnifiedInputFocusAfterSend(trackedPanels = [], requestId = createSendFocusRequestId()) {
  cancelUnifiedInputFocusRestoreAfterSend();
  isRestoringFocusAfterSend = true;
  activeSendFocusRequestId = requestId;

  trackedPanels.forEach(panel => scheduleChatgptBusyDetectionTimeout(panel, activeSendFocusRequestId));

  SEND_FOCUS_RESTORE_DELAYS.forEach((delay, index) => {
    const timerId = setTimeout(() => {
      if (!isRestoringFocusAfterSend || activeSendFocusRequestId !== requestId) {
        return;
      }

      if (index === SEND_FOCUS_RESTORE_DELAYS.length - 1) {
        sendFocusRestoreTimerIds = [];
        maybeStopSendFocusRestore();
      }

      // After the stop above, so a finished restore still gets this frame.
      focusUnifiedInput({ force: true });
    }, delay);

    sendFocusRestoreTimerIds.push(timerId);
  });

  return requestId;
}

function handleProviderStatusMessage(event) {
  const data = event?.data;
  if (!data || typeof data !== 'object') {
    return;
  }
  if (data.type === 'IKUNCHAT_OPEN_CHROME_SYNC_SETTINGS') {
    try { window.__ikunNativePanelBridge?.openChromeSyncSettings?.(); } catch (_) {}
    return;
  }
  if (data.type === 'IKUNCHAT_SYNC_PROVIDER_LOGIN') {
    const sourcePanel = findMessageSourcePanel(panels, event);
    if (sourcePanel) {
      const headerSyncBtn = document.getElementById(sourcePanel.id)?.querySelector('.sync-login-panel-btn') || null;
      syncSinglePanelLoginInfo(sourcePanel.id, headerSyncBtn);
    }
    return;
  }
  if (data.type === 'IKUNCHAT_OPEN_PROVIDER_LOGIN_IN_CHROME') {
    const sourcePanel = findMessageSourcePanel(panels, event);
    if (sourcePanel) openPanelLoginInChrome(sourcePanel);
    return;
  }

  const isTempChatMessage =
    data.type === IKUNCHAT_TEMP_CHAT_ENABLED || data.type === IKUNCHAT_TEMP_CHAT_DISABLED;
  const isLocationMessage = data.type === IKUNCHAT_PROVIDER_LOCATION;
  const isPageWidthMessage = data.type === IKUNCHAT_PAGE_WIDTH;
  const isVerificationMessage = data.type === IKUNCHAT_PROVIDER_VERIFICATION;
  const isResponseCompleteMessage = data.type === IKUNCHAT_PROVIDER_RESPONSE_COMPLETE;
  const isAlertStateMessage = data.type === IKUNCHAT_PROVIDER_ALERT_STATE;
  if (data.context !== MULTI_PANEL_PROVIDER_STATUS_CONTEXT
    || (!data.requestId && !isTempChatMessage && !isLocationMessage && !isPageWidthMessage
      && !isVerificationMessage && !isResponseCompleteMessage && !isAlertStateMessage)) {
    return;
  }

  let panel = findMessageSourcePanel(panels, event);
  // Alert-state messages may come from a provider's sign-in redirect (e.g.
  // login.microsoftonline.com, accounts.google.com) whose origin is not a
  // provider frame origin. Bind by iframe contentWindow instead.
  if (!panel && isAlertStateMessage && event?.source) {
    panel = panels.find((candidate) => candidate && candidate.iframe && candidate.iframe.contentWindow === event.source) || null;
  }
  // For alert-state reports, event.source / native panel id already binds the
  // message to this exact panel iframe (including accounts.google.com redirects
  // where detectProvider() inside the page no longer matches panel.providerId).
  if (!panel || (!isAlertStateMessage && data.provider !== panel.providerId)) {
    return;
  }

  switch (data.type) {
    case IKUNCHAT_PROVIDER_ALERT_STATE:
      if (data.authRedirect === true) {
        panel.authLoginRedirect = true;
        syncPanelVerificationIndicator(panel);
        refreshPanelErrorOverlay(panel);
        break;
      }
      panel.loginRequired = Boolean(data.login);
      panel.pageErrorActive = Boolean(data.pageError);
      panel.captchaRequired = Boolean(data.captcha);
      syncPanelVerificationIndicator(panel);
      break;
    case IKUNCHAT_PROVIDER_LOCATION:
      if (!isProviderAllowedUrl(panel.providerId, data.url)) {
        return;
      }
      panel.lastReportedAllowedUrl = data.url;
      panel.currentUrl = isProviderCurrentUrl(panel.providerId, data.url) ? data.url : null;
      if (isGeminiProvider(panel.providerId)) {
        const reportedAccountIndex = extractGoogleAccountIndexFromUrl(data.url);
        if (
          reportedAccountIndex !== null &&
          reportedAccountIndex !== getPanelGeminiAccountIndex(panel)
        ) {
          void updatePanelGeminiAccountIndex(panel, reportedAccountIndex, {
            persist: true,
            reloadPanel: false
          });
        }
      }
      break;
    case IKUNCHAT_PAGE_WIDTH:
      if (isNativePanel(panel)) {
        break;
      }
      if (!Number.isFinite(data.neededWidth) || data.neededWidth < 0) {
        return;
      }
      panel.pageNeededWidth = data.neededWidth;
      updatePanelFit(panel);
      break;
    case IKUNCHAT_PROVIDER_VERIFICATION: {
      const required = data.active === true;
      panel.verificationRequired = required;
      syncPanelVerificationIndicator(panel, required);
      updatePanelErrorButton();
      break;
    }
    case IKUNCHAT_PROVIDER_BUSY:
      if (!isSendFocusTrackedProvider(panel.providerId)) {
        return;
      }
      handleSendFocusProviderBusy(panel, data.requestId);
      break;
    case IKUNCHAT_PROVIDER_IDLE:
      if (!isSendFocusTrackedProvider(panel.providerId)) {
        return;
      }
      handleSendFocusProviderIdle(panel, data.requestId);
      break;
    case IKUNCHAT_PROVIDER_RESPONSE_COMPLETE:
      if (!panel.responsePendingStartedAt) {
        break;
      }
      if (
        panel.responsePendingRequestId &&
        data.requestId &&
        panel.responsePendingRequestId !== data.requestId
      ) {
        break;
      }
      clearPanelResponsePending(panel.id);
      break;
    case IKUNCHAT_PROVIDER_USER_INTERACTION:
      if (data.requestId === activeSendFocusRequestId) {
        cancelUnifiedInputFocusRestoreAfterSend();
        // The click that moved focus into the panel also blurred the unified
        // input, and the restore pulled focus back before this message
        // arrived. Return focus to the panel the user actually chose.
        if (document.activeElement === document.getElementById('unified-input')) {
          if (isNativePanel(panel)) {
            try {
              getNativePanelBridge()?.focus(panel.id);
            } catch {
              // ignore
            }
          } else {
            panel.iframe.focus({ preventScroll: true });
          }
          postToPanelFrame(panel, {
            type: 'IKUNCHAT_RESTORE_USER_FOCUS',
            context: 'multi-panel'
          });
        }
      }
      break;
    case IKUNCHAT_TEMP_CHAT_ENABLED:
      if (!tempChatPendingPanelIds.has(panel.id)) {
        return;
      }
      clearTemporaryChatRetriesForPanel(panel.id);
      tempChatPendingPanelIds.delete(panel.id);
      break;
    case IKUNCHAT_TEMP_CHAT_DISABLED:
      if (!tempChatDeactivationPendingPanelIds.has(panel.id)) {
        return;
      }
      clearTemporaryChatDeactivationRetriesForPanel(panel.id);
      tempChatDeactivationPendingPanelIds.delete(panel.id);
      break;
    default:
      break;
  }
}

async function getPendingMultiPanelAction() {
  try {
    const result = await chrome.storage.session.get(PENDING_MULTI_PANEL_ACTION_KEY);
    if (result && result[PENDING_MULTI_PANEL_ACTION_KEY]) {
      return result[PENDING_MULTI_PANEL_ACTION_KEY];
    }
  } catch (error) {
    // Ignore session storage errors
  }

  try {
    const result = await chrome.storage.local.get(PENDING_MULTI_PANEL_ACTION_KEY);
    return result ? result[PENDING_MULTI_PANEL_ACTION_KEY] : null;
  } catch (error) {
    return null;
  }
}

async function clearPendingMultiPanelAction() {
  try {
    await chrome.storage.session.remove(PENDING_MULTI_PANEL_ACTION_KEY);
  } catch (error) {
    // Ignore session storage errors
  }

  try {
    await chrome.storage.local.remove(PENDING_MULTI_PANEL_ACTION_KEY);
  } catch (error) {
    // Ignore local storage errors
  }
}

async function handlePendingMultiPanelAction() {
  const pendingAction = await getPendingMultiPanelAction();
  if (!pendingAction || !pendingAction.action) {
    return;
  }

  const handled = await handleMultiPanelAction(pendingAction.action, pendingAction.payload || {});
  if (handled) {
    await clearPendingMultiPanelAction();
  }
}

async function handleMultiPanelAction(action, payload = {}) {
  if (action === 'openPromptLibrary') {
    if (payload.selectedText) {
      applyPromptToInput(payload.selectedText);
    }
    openPromptModal();
    return true;
  }

  if (action === 'sendToPanel') {
    if (payload.selectedText) {
      applyPromptToInput(payload.selectedText);
    }
    return true;
  }

  if (action === 'switchProvider') {
    if (payload.providerId && panels.length > 0) {
      await switchPanelProvider(panels[0].id, payload.providerId);
    }
    if (payload.selectedText) {
      applyPromptToInput(payload.selectedText);
    }
    return true;
  }

  return false;
}

function registerRuntimeMessageListener() {
  if (!chrome?.runtime?.onMessage) return;

  chrome.runtime.onMessage.addListener((message) => {
    if (!message?.action || !isInitialized) {
      return;
    }

    handleMultiPanelAction(message.action, message.payload || {}).then((handled) => {
      if (handled) {
        clearPendingMultiPanelAction();
      }
    });
  });
}

async function loadSettings() {
  try {
    const settings = await chrome.storage.sync.get({
      multiPanelLayout: '1x3',
      googleProviderMode: DEFAULT_GOOGLE_PROVIDER_MODE,
      geminiAccountIndex: DEFAULT_GEMINI_ACCOUNT_INDEX
    });

    currentLayout = normalizeLayout(settings.multiPanelLayout);
    currentGoogleProviderMode = normalizeGoogleProviderMode(settings.googleProviderMode);
    currentGeminiAccountIndex = normalizeGeminiAccountIndex(settings.geminiAccountIndex);

    // Apply layout
    const panelGrid = document.getElementById('panel-grid');
    panelGrid.className = `layout-${currentLayout}`;
  } catch (error) {
    console.error('Error loading settings:', error);
  }
}

// ===== Open Mode Management =====
function registerTabAttachmentListener() {
  if (tabAttachmentListenerRegistered || !chrome?.tabs?.onAttached?.addListener) {
    return;
  }

  tabAttachmentListenerRegistered = true;
  chrome.tabs.onAttached.addListener((attachedTabId, attachInfo) => {
    if (currentTabId == null || attachedTabId !== currentTabId) {
      return;
    }

    if (isTogglingOpenMode) {
      pendingTabAttachmentWindowId = attachInfo?.newWindowId ?? Symbol('attached');
      return;
    }

    detectWindowType();
  });
}

async function detectWindowType() {
  try {
    const [currentWindow, currentTab] = await Promise.all([
      chrome.windows.getCurrent(),
      typeof chrome?.tabs?.getCurrent === 'function'
        ? chrome.tabs.getCurrent().catch(() => null)
        : Promise.resolve(null)
    ]);

    isPopupWindow = currentWindow?.type === 'popup';
    if (currentTab?.id != null) {
      currentTabId = currentTab.id;
    }
    if (!isPopupWindow && currentWindow?.id != null) {
      lastNormalWindowId = currentWindow.id;
    }

    updateToggleButton();
  } catch (error) {
    console.error('Error detecting window type:', error);
  }
}

let languageChangeChain = Promise.resolve();

function applyLanguageChangeFromStorage(newLanguage) {
  languageChangeChain = languageChangeChain
    .catch(() => {})
    .then(async () => {
      await initializeLanguage(newLanguage || null);
      translatePage();
      updateToggleButton();
      for (const panel of panels) {
        const provider = getProviderById(panel.providerId);
        const panelEl = document.getElementById(panel.id);
        const headerName = panelEl?.querySelector('.panel-provider-name');
        if (provider && headerName) headerName.textContent = provider.name;
      }
      applyLayoutOptionTitles();
      refreshPanelHeaderLocalizedTexts();
      syncLayoutWidthControl();
      updateActionButtons();
      refreshConversationExportLanguage();
    })
    .catch((error) => {
      console.error('Error applying language change:', error);
    });
  return languageChangeChain;
}

function applyLayoutOptionTitles() {
  document.querySelectorAll('.layout-option[data-layout]').forEach((btn) => {
    const layout = btn.dataset.layout || '';
    let label;
    if (layout === '1x1') {
      label = getLocalizedText('layoutOptionSinglePanel', 'Single Panel');
    } else if (/^1x\d+$/.test(layout)) {
      label = getLocalizedText('layoutOptionRowTitle', '$1 Row', [layout]);
    } else if (/^\d+x1$/.test(layout)) {
      label = getLocalizedText('layoutOptionColumnTitle', '$1 Column', [layout]);
    } else {
      label = getLocalizedText('layoutOptionGridTitle', '$1 Grid', [layout]);
    }
    btn.title = label;
    btn.setAttribute('aria-label', label);
  });
}

function refreshPanelHeaderLocalizedTexts() {
  document.querySelectorAll('.panel-google-mode-select').forEach((select) => {
    select.title = getLocalizedText('googleModeTitle', 'Google mode');
    if (select.options[0]) select.options[0].textContent = getLocalizedText('googleModeAi', 'AI Mode');
    if (select.options[1]) select.options[1].textContent = getLocalizedText('googleModeSearch', 'Search');
    fitPanelSelectWidth(select);
  });
  document.querySelectorAll('.panel-gemini-account-select').forEach((select) => {
    select.title = getLocalizedText('googleAccountTitle', 'Google account (/u/0, /u/1, …)');
  });
  document.querySelectorAll('#panel-grid .panel').forEach((panelEl) => {
    const panelId = panelEl.id;
    const syncLoginBtn = panelEl.querySelector('.sync-login-panel-btn');
    if (syncLoginBtn) {
      const label = getLocalizedText('btnSyncLoginPanelTitle', '同步登录信息');
      syncLoginBtn.title = label;
      syncLoginBtn.setAttribute('aria-label', label);
    }
    const refreshBtn = panelEl.querySelector('.refresh-panel-btn');
    if (refreshBtn) {
      const label = getLocalizedText('btnRefreshPanelTitle', 'Refresh');
      refreshBtn.title = label;
      refreshBtn.setAttribute('aria-label', label);
    }
    const switchBtn = panelEl.querySelector('.switch-provider-btn');
    if (switchBtn) {
      const label = getLocalizedText('btnSwitchProviderTitle', 'Switch Provider');
      switchBtn.title = label;
      switchBtn.setAttribute('aria-label', label);
    }
    const openBtn = panelEl.querySelector('.open-provider-top-level-btn');
    if (openBtn) {
      const label = getLocalizedText('openProviderTopLevelTitle', 'Open in new tab');
      openBtn.title = label;
      openBtn.setAttribute('aria-label', label);
    }
    const dragHandle = panelEl.querySelector('.panel-drag-handle');
    if (dragHandle) {
      const label = getLocalizedText('panelDragHandleTitle', 'Drag to reorder panel');
      dragHandle.title = label;
      dragHandle.setAttribute('aria-label', label);
    }
    syncPanelMutedVisual(panelEl, panelId);
    syncPanelMaximizeButton(panelEl, maximizedPanelId === panelId);
    const badge = panelEl.querySelector('.panel-verification-badge');
    if (badge) {
      badge.textContent = getLocalizedText('panelVerificationBadge', 'Verify');
      const label = getLocalizedText(
        'panelVerificationTitle',
        'Verification required. Click to complete it in a new tab, then refresh this panel.'
      );
      badge.title = label;
      badge.setAttribute('aria-label', label);
    }
  });
  updatePanelSelectors();
}

function updateToggleButton() {
  const btn = document.getElementById('toggle-open-mode-btn');
  if (!btn) return;

  const icon = btn.querySelector('.material-symbols-outlined');
  const text = btn.querySelector('.btn-text');

  if (isPopupWindow) {
    icon.textContent = 'tab';
    text.textContent = t('switchToTabMode') || 'Tab Mode';
    btn.title = t('switchToTabModeTitle') || 'Switch to Tab Mode';
  } else {
    icon.textContent = 'open_in_new';
    text.textContent = t('switchToPopupMode') || 'Popup Mode';
    btn.title = t('switchToPopupModeTitle') || 'Switch to Popup Mode';
  }
}

function collectCurrentState() {
  const handoff = prepareAttachmentsForOpenModeHandoff(uploadedAttachments);
  const state = {
    inputText: document.getElementById('unified-input')?.value || '',
    uploadedImages: handoff.preservedImages,
    ...(handoff.preservedAttachments.length > 0
      ? { uploadedAttachments: handoff.preservedAttachments }
      : {}),
    ...(handoff.omittedCount > 0
      ? { omittedAttachmentsCount: handoff.omittedCount }
      : {}),
    currentLayout: currentLayout,
    panels: panels.map(p => ({
      providerId: p.providerId,
      ...(isGeminiProvider(p.providerId)
        ? { geminiAccountIndex: getPanelGeminiAccountIndex(p) }
        : {}),
      ...(isPanelMuted(p.id) ? { muted: true } : {})
    })),
    googleProviderMode: currentGoogleProviderMode,
    geminiAccountIndex: currentGeminiAccountIndex,
    timestamp: Date.now()
  };
  return state;
}

async function clearPreservedStateKey(storageKey) {
  const removals = [];
  if (typeof chrome?.storage?.session?.remove === 'function') {
    removals.push(chrome.storage.session.remove(storageKey));
  }
  if (typeof chrome?.storage?.local?.remove === 'function') {
    removals.push(chrome.storage.local.remove(storageKey));
  }
  await Promise.allSettled(removals);
}

async function fallbackRecreateForOpenMode(targetIsPopup) {
  const state = collectCurrentState();
  const handoffToken = generateHandoffToken();
  const storageKey = createHandoffStorageKey(handoffToken);

  try {
    await chrome.storage.session.set({
      [storageKey]: state
    });
  } catch (error) {
    console.error('Error saving state:', error);
    const lightweightState = {
      ...state,
      uploadedImages: [],
      uploadedAttachments: [],
      omittedAttachmentsCount: Math.max(
        state.omittedAttachmentsCount || 0,
        uploadedAttachments.length
      )
    };
    try {
      await chrome.storage.session.set({
        [storageKey]: lightweightState
      });
    } catch {
      await chrome.storage.local.set({
        [storageKey]: lightweightState
      });
    }
  }

  const targetUrl = new URL(chrome.runtime.getURL('multi-panel/multi-panel.html'));
  targetUrl.searchParams.set(HANDOFF_QUERY_PARAM, handoffToken);
  const multiPanelUrl = targetUrl.toString();
  const newMode = targetIsPopup ? 'popup' : 'tab';

  try {
    if (!targetIsPopup) {
      await chrome.tabs.create({ url: multiPanelUrl, active: true });
    } else {
      await chrome.windows.create({
        url: multiPanelUrl,
        type: 'popup',
        width: DEFAULT_POPUP_WIDTH,
        height: DEFAULT_POPUP_HEIGHT
      });
    }
  } catch (createError) {
    await clearPreservedStateKey(storageKey);
    throw createError;
  }

  try {
    await chrome.storage.sync.set({ openMode: newMode });
  } catch (storageError) {
    console.error('Error saving open mode setting:', storageError);
  }

  if (!targetIsPopup) {
    window.close();
  } else {
    const currentTab = typeof chrome?.tabs?.getCurrent === 'function'
      ? await chrome.tabs.getCurrent().catch(() => null)
      : null;
    if (currentTab?.id != null && typeof chrome?.tabs?.remove === 'function') {
      await chrome.tabs.remove(currentTab.id);
    } else {
      window.close();
    }
  }
}

export async function toggleOpenMode() {
  if (isTogglingOpenMode) {
    return;
  }

  isTogglingOpenMode = true;
  pendingTabAttachmentWindowId = null;
  let expectedWindowId = null;
  try {
    try {
      const result = await switchTabOpenMode(chrome, {
        preferredNormalWindowId: lastNormalWindowId
      });

      expectedWindowId = result.windowId;
      isPopupWindow = result.isPopupWindow;
      currentTabId = result.tabId;
      if (result.previousNormalWindowId != null) {
        lastNormalWindowId = result.previousNormalWindowId;
      }

      updateToggleButton();

      try {
        await chrome.storage.sync.set({ openMode: result.mode });
      } catch (storageError) {
        console.error('Error saving open mode setting:', storageError);
      }

      return;
    } catch (reparentError) {
      if (reparentError instanceof OpenModeSwitchUnsupportedError) {
        console.warn('In-place mode switch unsupported, falling back to recreate:', reparentError);
        try {
          await fallbackRecreateForOpenMode(!isPopupWindow);
        } catch (fallbackError) {
          console.error('Fallback mode switch failed:', fallbackError);
          showToast(t('msgOpenModeSwitchFailed') || 'Unable to switch window mode right now. Please try again.');
        }
        return;
      }

      // Keep the live page and active chats intact when Chrome rejects a tab
      // or window edit transiently (for example while the user drags a tab).
      console.warn('In-place mode switch failed; preserving current session:', reparentError);
      showToast(t('msgOpenModeSwitchFailed') || 'Unable to switch window mode right now. Please try again.');
    }
  } finally {
    const observedWindowId = pendingTabAttachmentWindowId;
    pendingTabAttachmentWindowId = null;
    isTogglingOpenMode = false;

    if (
      observedWindowId != null &&
      (expectedWindowId == null || observedWindowId !== expectedWindowId)
    ) {
      await detectWindowType();
    }
  }
}

async function restoreStateIfNeeded() {
  try {
    const currentHref = typeof window !== 'undefined' ? window.location?.href : null;
    const handoffToken = getHandoffTokenFromUrl(currentHref);
    const storageKey = handoffToken
      ? createHandoffStorageKey(handoffToken)
      : PRESERVED_STATE_KEY;

    // Try session storage first, then local storage
    let result = typeof chrome?.storage?.session?.get === 'function'
      ? await chrome.storage.session.get(storageKey).catch(() => ({}))
      : {};
    if (!result?.[storageKey] && typeof chrome?.storage?.local?.get === 'function') {
      result = await chrome.storage.local.get(storageKey);
    }

    if (handoffToken) {
      const cleanedUrl = stripHandoffTokenFromUrl(currentHref);
      if (cleanedUrl && typeof window?.history?.replaceState === 'function') {
        try {
          window.history.replaceState(null, '', cleanedUrl);
        } catch {
          // Ignore History API restrictions in synthetic test environments.
        }
      }
    }

    const state = result?.[storageKey];
    if (state) {
      // Restore unified input text
      const input = document.getElementById('unified-input');
      if (input && state.inputText) {
        input.value = state.inputText;
        // Trigger resize to adjust textarea height
        resizeTextarea();
      }

      // Restore uploaded attachments (with legacy uploadedImages fallback)
      const restoredItems = Array.isArray(state.uploadedAttachments) && state.uploadedAttachments.length > 0
        ? state.uploadedAttachments
        : (Array.isArray(state.uploadedImages) ? state.uploadedImages : []);
      if (restoredItems.length > 0) {
        const encoder = new TextEncoder();
        uploadedAttachments = restoredItems.map(item => {
          if (item.kind === 'document' && typeof item.textContent === 'string' && !item.bytes) {
            const encoded = encoder.encode(item.textContent);
            return {
              ...item,
              bytes: encoded.buffer.slice(encoded.byteOffset, encoded.byteOffset + encoded.byteLength),
              size: item.size ?? encoded.byteLength
            };
          }
          return {
            kind: item.kind || 'image',
            ...item
          };
        });
        renderAttachmentPreviews();
      }
      if (state.omittedAttachmentsCount > 0) {
        showToast(
          getLocalizedText(
            'msgAttachmentsOmittedOnModeSwitch',
            'Large or binary documents were not preserved when switching view mode.'
          )
        );
      }

      // Restore layout
      if (state.currentLayout) {
        currentLayout = normalizeLayout(state.currentLayout);
        const panelGrid = document.getElementById('panel-grid');
        if (panelGrid) {
          panelGrid.className = `layout-${currentLayout}`;
        }
      }

      // Restore panel configuration (save to multiPanelSlots SSOT)
      if (state.panels && state.panels.length > 0) {
        pendingRestoredPanelAccounts = state.panels.map((p) => ({
          providerId: p.providerId,
          geminiAccountIndex: normalizeGeminiAccountIndex(p.geminiAccountIndex)
        }));
        pendingRestoredMutedSlots = state.panels
          .map((p, index) => (p?.muted === true
            ? {
              index,
              providerId: p.providerId,
              ...(isGeminiProvider(p.providerId) && normalizeGeminiAccountIndex(p.geminiAccountIndex) !== null
                ? { accountIndex: normalizeGeminiAccountIndex(p.geminiAccountIndex) }
                : {})
            }
            : null))
          .filter(Boolean);
        const restoredSlots = state.panels.map((p) =>
          createPanelSlot(p.providerId, p.geminiAccountIndex)
        );
        const availableProviderIds = new Set(
          (await getEnabledProviders()).map(({ id }) => id)
        );
        const existing = await chrome.storage.sync.get({
          multiPanelSlots: null,
          enabledProviders: null,
          multiPanelProviders: null
        });
        let previousSlots = null;
        if (Array.isArray(existing?.multiPanelSlots)) {
          previousSlots = existing.multiPanelSlots;
        } else if (Array.isArray(existing?.multiPanelProviders)) {
          const enabledSet = Array.isArray(existing?.enabledProviders)
            ? new Set(existing.enabledProviders)
            : null;
          previousSlots = existing.multiPanelProviders
            .filter((id) => !enabledSet || enabledSet.has(id) || !hasProviderDescriptor(id))
            .map((id) => createPanelSlot(id));
        }
        const nextMultiPanelSlots = preserveForeignCustomSlots(
          restoredSlots,
          previousSlots,
          (id) => availableProviderIds.has(id)
        );
        lastWrittenSlotsSignature = serializeSlotsSignature(nextMultiPanelSlots);
        await chrome.storage.sync.set({ multiPanelSlots: nextMultiPanelSlots });
      }

      if (state.googleProviderMode) {
        await chrome.storage.sync.set({
          googleProviderMode: normalizeGoogleProviderMode(state.googleProviderMode)
        });
      }

      if (state.geminiAccountIndex !== undefined) {
        await chrome.storage.sync.set({
          geminiAccountIndex: normalizeGeminiAccountIndex(state.geminiAccountIndex)
        });
      }

      await clearPreservedStateKey(storageKey);
    }
  } catch (error) {
    console.error('Error restoring state:', error);
  }
}

async function initializePanels() {
  try {
    const settings = await chrome.storage.sync.get({
      multiPanelSlots: null,
      providerOrder: null,
      enabledProviders: DEFAULT_PROVIDERS,
      multiPanelProviders: null
    });
    const availableProviderIds = new Set(
      (await getEnabledProviders()).map(({ id }) => id)
    );

    const panelCount = LAYOUT_PANEL_COUNTS[currentLayout] || 4;
    const {
      slots: initialSlots,
      source: initialSlotsSource
    } = resolveInitialPanelSlotsWithSource({
      multiPanelSlots: settings.multiPanelSlots,
      providerOrder: settings.providerOrder,
      enabledProviders: settings.enabledProviders,
      legacyMultiPanelProviders: settings.multiPanelProviders,
      availableProviderIds,
      defaultProviderIds: DEFAULT_PROVIDERS,
      maxCount: panelCount
    });
    const count = initialSlots.length;

    if (initialSlots.some(slot => requiresOptionalProviderAccessSync(slot.providerId))) {
      await requestOptionalProviderAccessSync();
    }

    const restoredQueue = Array.isArray(pendingRestoredPanelAccounts)
      ? [...pendingRestoredPanelAccounts]
      : null;
    pendingRestoredPanelAccounts = null;

    // Create all panels and load in parallel for fastest total time
    for (let i = 0; i < count; i++) {
      const slot = initialSlots[i];
      let resolvedGeminiAccountIndex;
      if (isGeminiProvider(slot.providerId)) {
        if (slot.accountIndex !== undefined) {
          resolvedGeminiAccountIndex = slot.accountIndex;
        } else if (initialSlotsSource === 'slots') {
          // Explicit Default (`null`) Gemini slots in multiPanelSlots must stay
          // Default on reopen instead of inheriting global currentGeminiAccountIndex.
          resolvedGeminiAccountIndex = null;
        }
      }
      if (restoredQueue && isGeminiProvider(slot.providerId)) {
        const matchIdx = restoredQueue.findIndex(entry => entry.providerId === slot.providerId);
        if (matchIdx !== -1) {
          resolvedGeminiAccountIndex = restoredQueue.splice(matchIdx, 1)[0].geminiAccountIndex;
        }
      }
      await addPanel(slot.providerId, {
        saveConfig: false,
        geminiAccountIndex: resolvedGeminiAccountIndex
      });
    }

    const restoredMutedSource = Array.isArray(pendingRestoredMutedSlots)
      ? pendingRestoredMutedSlots
      : await loadMutedSlotsFromSession();
    pendingRestoredMutedSlots = null;
    mutedPanelIds = matchRestoredMutedPanelIds(
      panels,
      restoredMutedSource,
      getPanelGeminiAccountIndex
    );
    panels.forEach((panel) => {
      if (mutedPanelIds.has(panel.id)) {
        syncPanelMutedVisual(document.getElementById(panel.id), panel.id);
      }
    });
    if (mutedPanelIds.size > 0) {
      await persistMutedSlotsToSession();
    }

    if (count > 0) {
      await saveProviderConfiguration();
    }

    // Update panel selectors in toolbar
    updatePanelSelectors();
    updateActionButtons();
    syncDragHandlesVisibility();
  } catch (error) {
    console.error('Error initializing panels:', error);
  }
}

// ===== Panel Management =====

function setOriginBadgeText(badgeEl, origin) {
  if (!badgeEl.shadowRoot) {
    const shadow = badgeEl.attachShadow({ mode: 'open' });
    const bdiEl = document.createElement('bdi');
    bdiEl.dir = 'ltr';
    bdiEl.style.direction = 'ltr';
    bdiEl.style.unicodeBidi = 'isolate';
    bdiEl.appendChild(document.createElement('slot'));
    shadow.appendChild(bdiEl);
  }
  badgeEl.textContent = origin;
  badgeEl.title = origin;
}

function syncPanelCustomOriginBadge(panelEl, headerLeftEl, headerNameEl, providerId) {
  const customOrigin = getCustomProviderOrigin(providerId);
  const existingBadge = headerLeftEl.querySelector('.panel-origin-badge');

  headerNameEl.className = 'panel-provider-name';

  if (!customOrigin) {
    delete panelEl.dataset.customProvider;
    existingBadge?.remove();
    return;
  }

  panelEl.dataset.customProvider = 'true';

  const badgeEl = existingBadge || document.createElement('span');
  badgeEl.className = 'panel-origin-badge';
  setOriginBadgeText(badgeEl, customOrigin);
  if (!existingBadge) {
    headerLeftEl.appendChild(badgeEl);
  }
}

function appendMenuOriginBadgeIfCustom(itemEl, nameSpan, providerId) {
  const customOrigin = getCustomProviderOrigin(providerId);
  if (!customOrigin) {
    return;
  }

  itemEl.dataset.customProvider = 'true';
  nameSpan.className = 'menu-provider-name';
  const originBadgeEl = document.createElement('span');
  originBadgeEl.className = 'menu-origin-badge';
  setOriginBadgeText(originBadgeEl, customOrigin);
  itemEl.appendChild(originBadgeEl);
}

async function addPanel(providerId, { saveConfig = true, geminiAccountIndex } = {}) {
  // Sync before the capacity check so no await separates the check from the
  // panel being added.
  if (saveConfig && requiresOptionalProviderAccessSync(providerId)) {
    await requestOptionalProviderAccessSync();
  }
  if (providerId === 'grok') {
    await requestGrokWebSocketCookieSync();
  }
  let cookieSyncBlocked = false;
  if (requiresEmbeddedFrameCookieSync(providerId)) {
    const cookieSyncResult = await requestEmbeddedFrameCookieSync();
    cookieSyncBlocked = hasPendingEmbeddedCookieCleanupForProvider(providerId, cookieSyncResult);
  }

  if (panels.length >= MAX_PANELS) {
    showToast(getLocalizedText('msgMaxPanelsReached', 'Maximum number of panels reached ($1)', [String(MAX_PANELS)]));
    return;
  }

  const provider = getProviderById(providerId);
  if (!provider) {
    console.error('Provider not found:', providerId);
    return;
  }

  // Everything from the capacity check to panels.push() below runs without
  // awaiting, so concurrent calls cannot both pass the check.
  // Auto layout adjustment: upgrade from 1xN to 1x(N+1) when adding panel exceeds capacity
  const newPanelCount = panels.length + 1;
  const adjustedLayout = getAutoAdjustedLayout(currentLayout, newPanelCount);

  if (adjustedLayout) {
    // Apply layout directly without calling setLayout (to avoid recursion from adjustPanelCount)
    currentLayout = adjustedLayout;
    const panelGrid = document.getElementById('panel-grid');
    panelGrid.className = `layout-${adjustedLayout}`;

    // Update layout button states (if layout modal is open)
    document.querySelectorAll('.layout-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.layout === adjustedLayout);
    });
    // The adjusted layout is saved together with the new panel below.
  }

  const panelId = `panel-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  const resolvedGeminiAccountIndex = isGeminiProvider(providerId)
    ? normalizeGeminiAccountIndex(
      geminiAccountIndex !== undefined ? geminiAccountIndex : currentGeminiAccountIndex
    )
    : DEFAULT_GEMINI_ACCOUNT_INDEX;

  const panelGrid = document.getElementById('panel-grid');

  // Restore maximized overlay when adding a panel interactively so the new panel is visible
  if (saveConfig && maximizedPanelId) {
    restoreMaximizedPanel();
  }

  // Create panel element
  const panelEl = document.createElement('div');
  panelEl.className = 'panel-item';
  panelEl.id = panelId;
  panelEl.dataset.muted = 'false';

  const headerEl = document.createElement('div');
  headerEl.className = 'panel-header';

  const headerLeftEl = document.createElement('div');
  headerLeftEl.className = 'panel-header-left';
  const dragHandleLabel = getLocalizedText('panelDragHandleTitle', 'Drag to reorder panel');
  const dragHandleBtn = createIconButtonWithMarkup(
    'panel-drag-handle',
    dragHandleLabel,
    DRAG_HANDLE_ICON_SVG
  );
  dragHandleBtn.type = 'button';
  dragHandleBtn.setAttribute('aria-label', dragHandleLabel);
  dragHandleBtn.hidden = !supportsMoveBefore();
  const headerIconEl = createProviderIconImage(provider, 'provider-icon');
  const headerNameEl = document.createElement('span');
  headerNameEl.className = 'panel-provider-name';
  headerNameEl.textContent = provider.name;
  const verificationBadgeEl = document.createElement('button');
  verificationBadgeEl.type = 'button';
  verificationBadgeEl.className = 'panel-verification-badge';
  verificationBadgeEl.hidden = true;
  verificationBadgeEl.textContent = getLocalizedText('panelVerificationBadge', 'Verify');
  const verificationBadgeLabel = getLocalizedText(
    'panelVerificationTitle',
    'Verification required. Click to complete it in a new tab, then refresh this panel.'
  );
  verificationBadgeEl.title = verificationBadgeLabel;
  verificationBadgeEl.setAttribute('aria-label', verificationBadgeLabel);
  verificationBadgeEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const currentPanel = panels.find((candidate) => candidate.id === panelId);
    if (currentPanel) {
      openProviderTopLevel(currentPanel);
    }
  });
  const mutedBadgeEl = document.createElement('span');
  mutedBadgeEl.className = 'panel-muted-badge';
  mutedBadgeEl.hidden = true;
  mutedBadgeEl.textContent = getLocalizedText('panelMutedBadge', 'Muted');
  headerLeftEl.append(dragHandleBtn, headerIconEl, headerNameEl, verificationBadgeEl, mutedBadgeEl);
  syncPanelCustomOriginBadge(panelEl, headerLeftEl, headerNameEl, providerId);

  const headerRightEl = document.createElement('div');
  headerRightEl.className = 'panel-header-right';
  populatePanelHeaderRight(headerRightEl, providerId, resolvedGeminiAccountIndex, panelId);

  headerEl.append(headerLeftEl, headerRightEl);

  const iframeContainerEl = document.createElement('div');
  iframeContainerEl.className = 'panel-iframe-container';

  const loadingEl = document.createElement('div');
  loadingEl.className = 'panel-loading';
  renderPanelLoadingContent(loadingEl, provider, getLocalizedText('panelLoadingProvider', 'Loading $1...', [provider.name]));

  const iframe = document.createElement('iframe');
  try { iframe.name = panelId; } catch (_) {}
  const initialFrameUrl = getProviderFrameUrl(providerId, resolvedGeminiAccountIndex);
  const useNativePanel = isNativePanelProvider(providerId) && !cookieSyncBlocked;
  iframe.setAttribute(
    'sandbox',
    'allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads'
  );
  iframe.setAttribute('allow', 'clipboard-read; clipboard-write');
  if (useNativePanel) {
    // Qwen runs in a native top-level WebContentsView; the iframe stays as an
    // invisible placeholder so legacy panel.iframe / contentWindow checks work.
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');
  }

  // Add to panels array before setting src / mounting so load handlers always see panel state
  const panel = {
    id: panelId,
    providerId,
    geminiAccountIndex: resolvedGeminiAccountIndex,
    iframe,
    currentUrl: null,
    state: cookieSyncBlocked ? 'blocked' : 'loading',
    pendingCookieCleanupBlocked: cookieSyncBlocked,
    pageNeededWidth: 0,
    verificationRequired: false,
    captchaRequired: false,
    loginRequired: false,
    syncLoginForced: false,
    frameErrorUrl: null,
    authLoginRedirect: false,
    pageErrorActive: false,
    nativeView: useNativePanel,
    nativeAttached: false,
    nativeLoaded: false,
    nativeViewId: null,
    nativeAttachToken: 0,
    fit: createPanelFitState()
  };
  panels.push(panel);

  // Handle iframe load
  // Grace period after load to catch AI pages that auto-focus after JS init
  const LOAD_GRACE_PERIOD = 3000;
  iframe.addEventListener('load', () => {
    clearPanelResponsePending(panelId);
    const currentPanel = panels.find(p => p.id === panelId);
    if (isPanelPendingCleanupBlocked(currentPanel)) {
      return;
    }
    if (currentPanel && isNativePanel(currentPanel)) {
      // Placeholder iframe (about:blank); the native WebContentsView reports
      // its own load lifecycle via ikun-native-view-event.
      return;
    }
    const finishLoad = () => {
      delete loadingEl.dataset.blockedReason;
      loadingEl.classList.add('hidden');
      const livePanel = panels.find(p => p.id === panelId);
      if (livePanel && livePanel.sendError) {
        livePanel.sendError = null;
        updatePanelErrorButton();
      }
      if (isTemporaryChatModeEnabled && livePanel && requiresTemporaryChatActivationRetry(livePanel.providerId)) {
        startTemporaryChatActivationForPanel(livePanel);
      } else if (
        !isTemporaryChatModeEnabled &&
        livePanel &&
        tempChatDeactivationPendingPanelIds.has(livePanel.id)
      ) {
        startTemporaryChatDeactivationForPanel(livePanel);
      }
      setTimeout(() => {
        loadingPanelIds.delete(panelId);
      }, LOAD_GRACE_PERIOD);
    };
    if (currentPanel && customSwRecoveryController && isCustomWebProvider(currentPanel.providerId)) {
      void customSwRecoveryController.handleFrameLoad(currentPanel, { onSettled: finishLoad });
      return;
    }
    if (currentPanel && currentPanel.providerId === PERPLEXITY_PROVIDER_ID && perplexityEmbedRecovery) {
      // Perplexity may land on a chrome-error frame (e.g. cached refusal) that
      // still fires `load`. Confirm a real document loaded by waiting for the
      // provider content script's location message; on timeout, do at most
      // ONE forced recovery reload per panel URL.
      const loadStartedAt = Date.now();
      const expectedPanelId = currentPanel.id;
      const checkLoaded = () => {
        const livePanel = panels.find(p => p.id === expectedPanelId);
        if (!livePanel || livePanel.providerId !== PERPLEXITY_PROVIDER_ID) {
          return;
        }
        if (livePanel.lastReportedAllowedUrl) {
          finishLoad();
          return;
        }
        if (Date.now() - loadStartedAt > 6000) {
          if (perplexityEmbedRecovery.recoverOnce) {
            void perplexityEmbedRecovery.recoverOnce(livePanel, initialFrameUrl).then((didReload) => {
              if (!didReload) finishLoad();
            });
          } else {
            finishLoad();
          }
          return;
        }
        setTimeout(checkLoaded, 400);
      };
      setTimeout(checkLoaded, 1200);
      return;
    }
    finishLoad();
  });

  iframe.addEventListener('error', () => {
    const currentPanel = panels.find(p => p.id === panelId);
    if (isPanelPendingCleanupBlocked(currentPanel)) {
      return;
    }
    const currentProvider = (currentPanel && getProviderById(currentPanel.providerId)) || provider;
    renderPanelLoadingContent(loadingEl, currentProvider, getLocalizedText('panelLoadFailed', 'Failed to load $1', [currentProvider.name]));
    loadingPanelIds.delete(panelId);
  });

  if (cookieSyncBlocked) {
    iframeContainerEl.append(loadingEl, iframe);
    panelEl.append(headerEl, iframeContainerEl);
    setPanelPendingCleanupBlocked(panel, panelEl);
  } else {
    customSwRecoveryController?.notifyNavigationStart(panel, initialFrameUrl);
    iframeContainerEl.append(loadingEl, iframe);
    panelEl.append(headerEl, iframeContainerEl);
    if (isNativePanel(panel)) {
      // The native WebContentsView is attached after the panel DOM is mounted
      // so its initial bounds can be measured from the placeholder container.
    } else if (providerId === PERPLEXITY_PROVIDER_ID && perplexityEmbedRecovery) {
      perplexityEmbedRecovery.prepareForNavigation().then(() => {
        if (panels.includes(panel) && panel.providerId === PERPLEXITY_PROVIDER_ID) {
          iframe.setAttribute('src', initialFrameUrl);
        }
      });
    } else {
      iframe.setAttribute('src', initialFrameUrl);
    }
    loadingPanelIds.add(panelId);
  }

  panelGrid.appendChild(panelEl);
  if (isNativePanel(panel)) {
    attachNativePanelView(panel, initialFrameUrl);
  }
  panelFitObserver?.observe(iframe.parentElement);
  resetFillRetryState();

  bindPanelDragHandle(dragHandleBtn, panelId);
  bindPanelHeaderActions(panelId);

  // Save provider configuration
  if (saveConfig) {
    await saveProviderConfiguration();
  }

  // Update panel selectors to show logo and name
  updatePanelSelectors();
  syncDragHandlesVisibility();
}

function removePanel(panelId, { saveConfig = true } = {}) {
  const panelIndex = panels.findIndex(p => p.id === panelId);
  if (panelIndex === -1) return;

  const removedPanel = panels[panelIndex];
  if (removedPanel && (removedPanel.nativeView || removedPanel.nativeAttached)) {
    destroyNativePanelView(removedPanel);
  }

  if (maximizedPanelId === panelId) {
    restoreMaximizedPanel();
  }
  cancelActivePanelDrag();

  customApiHostBridge?.abortPanelStream(panelId);
  customSwRecoveryController?.notifyPanelRemoved(panelId);
  clearTemporaryChatRetriesForPanel(panelId);
  clearPanelResponsePending(panelId);

  const fitContainer = panels[panelIndex].iframe?.parentElement;
  if (fitContainer) {
    panelFitObserver?.unobserve(fitContainer);
  }

  // Remove from DOM
  const panelEl = document.getElementById(panelId);
  if (panelEl) {
    panelEl.remove();
  }

  // Remove from arrays and sets
  panels.splice(panelIndex, 1);
  loadingPanelIds.delete(panelId);
  const wasMuted = mutedPanelIds.delete(panelId);
  if (wasMuted || mutedPanelIds.size > 0) {
    void persistMutedSlotsToSession();
  }
  resetFillRetryState();

  // Auto-shrink layout if applicable
  const shrunkLayout = getAutoShrunkLayout(currentLayout, panels.length);
  if (shrunkLayout) {
    currentLayout = shrunkLayout;
    const panelGrid = document.getElementById('panel-grid');
    panelGrid.className = `layout-${shrunkLayout}`;
    if (maximizedPanelId) {
      panelGrid.classList.add('has-maximized-panel');
    }

    // Update layout button states
    document.querySelectorAll('.layout-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.layout === shrunkLayout);
    });
  }

  // Update selectors
  updatePanelSelectors();
  syncDragHandlesVisibility();

  // Save configuration
  if (saveConfig) {
    saveProviderConfiguration();
  }
}

async function switchPanelProvider(panelId, newProviderId) {
  const panel = panels.find(p => p.id === panelId);
  if (!panel) return;

  const provider = getProviderById(newProviderId);
  if (!provider) return;

  const panelEl = document.getElementById(panelId);
  if (!panelEl) return;

  resetFillRetryState();
  customApiHostBridge?.abortPanelStream(panelId);

  if (isGoogleProvider(newProviderId)) {
    syncGoogleModeControls();
  }

  if (requiresOptionalProviderAccessSync(newProviderId)) {
    await requestOptionalProviderAccessSync();
  }

  if (newProviderId === 'grok') {
    await requestGrokWebSocketCookieSync();
  }
  const previousProviderId = panel.providerId;
  const wasBlockedForSameProvider =
    isPanelPendingCleanupBlocked(panel) && previousProviderId === newProviderId;
  let cookieSyncBlocked = false;
  if (requiresEmbeddedFrameCookieSync(newProviderId)) {
    const cookieSyncResult = await requestEmbeddedFrameCookieSync();
    cookieSyncBlocked = shouldKeepPanelPendingCleanupBlocked(newProviderId, cookieSyncResult, {
      wasBlocked: wasBlockedForSameProvider
    });
  }

  const nextGeminiAccountIndex = isGeminiProvider(newProviderId)
    ? currentGeminiAccountIndex
    : DEFAULT_GEMINI_ACCOUNT_INDEX;

  // Update panel header
  const headerLeft = panelEl.querySelector('.panel-header-left');
  const headerIcon = headerLeft.querySelector('img');
  const headerName = headerLeft.querySelector('.panel-provider-name');
  const headerRight = panelEl.querySelector('.panel-header-right');
  headerIcon.setAttribute('src', getThemeAwareProviderIcon(provider));
  headerIcon.dataset.providerId = provider.id;
  headerIcon.setAttribute('alt', provider.name);
  headerName.textContent = provider.name;
  syncPanelCustomOriginBadge(panelEl, headerLeft, headerName, newProviderId);

  // Replacing a panel's provider clears any temporary mute on that slot
  if (mutedPanelIds.delete(panelId)) {
    void persistMutedSlotsToSession();
  }
  populatePanelHeaderRight(headerRight, newProviderId, nextGeminiAccountIndex, panelId);
  syncPanelMutedVisual(panelEl, panelId);
  panel.verificationRequired = false;
  panel.captchaRequired = false;
  panel.loginRequired = false;
  panel.syncLoginForced = false;
  panel.frameErrorUrl = null;
  panel.authLoginRedirect = false;
  panel.pageErrorActive = false;
  removePanelForceLoginOverlay(panel);
  syncPanelVerificationIndicator(panel, false);
  clearPanelResponsePending(panelId);

  // Update iframe
  const iframe = panelEl.querySelector('iframe');

  // Update panel data
  panel.providerId = newProviderId;
  if (perplexityEmbedRecovery) perplexityEmbedRecovery.resetPanel(panelId);
  panel.geminiAccountIndex = nextGeminiAccountIndex;
  panel.iframe = iframe;
  panel.currentUrl = null;
  panel.lastReportedAllowedUrl = null;
  panel.pageNeededWidth = 0;
  const nextIsNative = isNativePanelProvider(newProviderId) && !cookieSyncBlocked;
  if (panel.nativeView && !nextIsNative) {
    destroyNativePanelView(panel);
    panel.nativeView = false;
    if (iframe) {
      iframe.style.display = '';
      iframe.removeAttribute('aria-hidden');
    }
  } else if (!panel.nativeView && nextIsNative) {
    panel.nativeView = true;
    panel.nativeAttached = false;
    panel.nativeLoaded = false;
    if (iframe) {
      iframe.style.display = 'none';
      iframe.setAttribute('aria-hidden', 'true');
      if (iframe.getAttribute('src') && iframe.getAttribute('src') !== 'about:blank') {
        iframe.setAttribute('src', 'about:blank');
      }
    }
  }
  updatePanelFit(panel);
  bindPanelHeaderActions(panelId);
  if (cookieSyncBlocked) {
    if (iframe) {
      iframe.src = 'about:blank';
    }
    setPanelPendingCleanupBlocked(panel, panelEl);
  } else {
    clearPanelPendingCleanupBlocked(panel);
    reloadPanelIframe(panel);
  }

  // Update selectors and save
  updatePanelSelectors();
  await saveProviderConfiguration();
}

function isPanelAttentionRequired(panel) {
  return Boolean(
    panel && (
      panel.verificationRequired === true ||
      panel.captchaRequired === true ||
      panel.responseSlow === true ||
      panel.loginRequired === true ||
      panel.authLoginRedirect === true ||
      Boolean(panel.frameErrorUrl) ||
      panel.pageErrorActive === true
    )
  );
}

function getPanelAttentionReasonText(panel) {
  if (!panel) return '';
  const reasons = [];
  if (panel.loginRequired) reasons.push(getLocalizedText('panelAlertLoginReason', '未登录 / 登录已失效'));
  if (panel.authLoginRedirect) reasons.push(getLocalizedText('panelAlertLoginRedirectReason', '页面跳转到了登录页'));
  if (panel.verificationRequired) reasons.push(getLocalizedText('panelAlertVerifyReason', '需要完成滑块/人机验证'));
  if (panel.captchaRequired) reasons.push(getLocalizedText('panelAlertCaptchaReason', '需要点击完成人机/身份验证'));
  if (panel.pageErrorActive) reasons.push(getLocalizedText('panelAlertErrorReason', '页面报错弹窗或安全验证拦截'));
  if (panel.frameErrorUrl) reasons.push(getLocalizedText('panelAlertFrameErrorReason', '页面加载失败'));
  if (panel.responseSlow) reasons.push(getLocalizedText('panelAlertTimeoutReason', '提问后超过 4 分钟未完成回答'));
  return reasons.join('；');
}

function getPanelSendErrorReasonText(reason) {
  const key = String(reason || '').trim();
  const labels = {
    'submit-failed': '发送失败，消息未提交',
    'control-not-found': '未找到输入框或发送按钮',
    'timeout': '发送超时，未检测到提交',
    'action-timeout': '发送超时，未检测到提交',
    'injection-error': '写入问题内容失败',
    'injection-error-submit': '发送失败，消息未提交'
  };
  return labels[key] || `发送失败（${key || '未知错误'}）`;
}

function getPanelIssueEntries() {
  return panels
    .filter((panel) => panel && (isPanelAttentionRequired(panel) || panel.sendError?.reason))
    .map((panel) => {
      const provider = getProviderById(panel.providerId);
      const reasons = [getPanelAttentionReasonText(panel)];
      if (panel.sendError?.reason) reasons.push(getPanelSendErrorReasonText(panel.sendError.reason));
      return {
        panel,
        providerName: provider?.name || panel.providerId || 'AI',
        reason: reasons.filter(Boolean).join('；') || '页面异常'
      };
    });
}

function closePanelErrorMenu() {
  const menu = document.querySelector('.panel-error-menu');
  menu?.remove();
  const btn = document.getElementById('panel-error-btn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
  if (menu) syncAllNativePanelBounds(true);
}

function focusPanelFromPanelIssue(panel) {
  if (!panel) return;
  if (panel.sendError) {
    panel.sendError = null;
    updatePanelErrorButton();
  }
  const panelEl = document.getElementById(panel.id);
  if (!panelEl) return;

  // Jump to the problematic panel exactly like clicking its top selector chip:
  // leave any other maximized panel first, then scroll this panel to the left edge.
  if (maximizedPanelId && maximizedPanelId !== panel.id) {
    restoreMaximizedPanel();
  }
  if (maximizedPanelId !== panel.id) {
    scrollPanelToLeftEdge(panel.id, { smooth: false });
  }

  panelEl.classList.remove('panel-issue-flash');
  void panelEl.offsetWidth;
  panelEl.classList.add('panel-issue-flash');
  setTimeout(() => panelEl.classList.remove('panel-issue-flash'), 1800);

  setTimeout(() => {
    if (isNativePanel(panel)) {
      try {
        getNativePanelBridge()?.focus?.(panel.id);
      } catch {
        // ignore
      }
    } else if (panel.iframe) {
      try {
        panel.iframe.focus({ preventScroll: true });
      } catch {
        // ignore
      }
    }
  }, 60);
}

function renderPanelErrorMenu(btn, issues) {
  closePanelErrorMenu();
  if (!btn) return;
  const menu = document.createElement('div');
  menu.className = 'panel-error-menu';
  menu.setAttribute('role', 'menu');
  menu.dataset.signature = issues.map((item) => `${item.panel.id}:${item.reason}`).join('|');

  const header = document.createElement('div');
  header.className = 'panel-error-menu-header';
  header.textContent = issues.length ? `报错信息（${issues.length}）` : '报错信息';
  menu.appendChild(header);

  if (!issues.length) {
    const empty = document.createElement('div');
    empty.className = 'panel-error-menu-empty';
    empty.textContent = '暂无报错';
    menu.appendChild(empty);
  } else {
    issues.forEach(({ panel, providerName, reason }) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'panel-error-item';
      item.setAttribute('role', 'menuitem');
      item.dataset.panelId = panel.id;

      const icon = document.createElement('span');
      icon.className = 'panel-error-item-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>';

      const text = document.createElement('span');
      text.className = 'panel-error-item-text';
      const provider = document.createElement('span');
      provider.className = 'panel-error-item-provider';
      provider.textContent = providerName;
      const detail = document.createElement('span');
      detail.className = 'panel-error-item-reason';
      detail.textContent = reason;
      text.append(provider, detail);

      const arrow = document.createElement('span');
      arrow.className = 'panel-error-item-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>';
      item.append(icon, text, arrow);
      item.addEventListener('click', () => {
        closePanelErrorMenu();
        focusPanelFromPanelIssue(panel);
      });
      menu.appendChild(item);
    });
  }

  document.body.appendChild(menu);
  const rect = btn.getBoundingClientRect();
  const menuWidth = Math.min(320, window.innerWidth - 24);
  const left = Math.min(
    Math.max(12, window.innerWidth - menuWidth - 12),
    Math.max(12, rect.right - menuWidth)
  );
  menu.style.left = `${Math.round(left)}px`;
  menu.style.top = `${Math.round(rect.bottom + 8)}px`;
  btn.setAttribute('aria-expanded', 'true');
  syncAllNativePanelBounds(true);
}

function updatePanelErrorButton() {
  const btn = document.getElementById('panel-error-btn');
  if (!btn) return;
  const issues = getPanelIssueEntries();
  btn.classList.toggle('has-error', issues.length > 0);
  const title = issues.length ? `报错信息（${issues.length}）` : '报错信息';
  btn.title = title;
  btn.setAttribute('aria-label', title);
  const openMenu = document.querySelector('.panel-error-menu');
  if (openMenu) {
    const signature = issues.map((item) => `${item.panel.id}:${item.reason}`).join('|');
    if (openMenu.dataset.signature !== signature) {
      renderPanelErrorMenu(btn, issues);
    }
  }
}

function togglePanelErrorMenu() {
  const btn = document.getElementById('panel-error-btn');
  if (!btn) return;
  if (document.querySelector('.panel-error-menu')) {
    closePanelErrorMenu();
    return;
  }
  dismissExistingDropdownMenus('.add-panel-menu, .provider-switcher-menu, .panel-error-menu');
  renderPanelErrorMenu(btn, getPanelIssueEntries());
}

function setupPanelErrorMenu() {
  const btn = document.getElementById('panel-error-btn');
  if (!btn || btn.dataset.bound === 'true') return;
  btn.dataset.bound = 'true';
  btn.setAttribute('aria-haspopup', 'menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', togglePanelErrorMenu);
  document.addEventListener('mousedown', (event) => {
    const menu = document.querySelector('.panel-error-menu');
    if (!menu) return;
    if (menu.contains(event.target) || btn.contains(event.target)) return;
    closePanelErrorMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanelErrorMenu();
  });
  window.addEventListener('resize', closePanelErrorMenu);
  document.addEventListener('scroll', closePanelErrorMenu, true);
  updatePanelErrorButton();
  setInterval(updatePanelErrorButton, 1000);
}

function panelNeedsLoginAttention(panel) {
  return Boolean(panel && (panel.loginRequired === true || panel.authLoginRedirect === true));
}

function syncPanelSelectorOverflowLoginIndicator() {
  const toggle = document.querySelector('#panel-selectors .panel-selector-overflow-toggle');
  if (!toggle) return;
  const providerPanels = panels.filter(panel => getProviderById(panel.providerId));
  const hiddenNeedsLogin = providerPanels
    .slice(PANEL_SELECTOR_VISIBLE_LIMIT)
    .some(panelNeedsLoginAttention);
  const hiddenNeedsAttention = providerPanels
    .slice(PANEL_SELECTOR_VISIBLE_LIMIT)
    .some((panel) => isPanelAttentionRequired(panel));
  toggle.classList.toggle('is-login-required-hidden', hiddenNeedsLogin || hiddenNeedsAttention);
}

function syncPanelVerificationIndicator(panel) {
  if (!panel) {
    return;
  }
  const attention = isPanelAttentionRequired(panel);
  const panelEl = document.getElementById(panel.id);
  const badge = panelEl?.querySelector('.panel-verification-badge');
  if (badge) {
    badge.hidden = panel.verificationRequired !== true;
  }
  const selector = Array.from(document.querySelectorAll('.panel-selector'))
    .find((el) => el.dataset.panelId === panel.id);
  if (selector) {
    selector.classList.toggle('is-verification-required', attention);
    selector.classList.toggle('is-response-timeout', Boolean(panel.responseSlow));
  }
  syncPanelSelectorOverflowLoginIndicator();
  updatePanelErrorButton();
}

// ---------------------------------------------------------------------------
// Forced "请同步登录信息" error banner for panels that are still logged out
// after a Chrome login sync. Same layout as the in-page prompt, but its button
// is 「登录」 and opens that provider's page in Chrome to log in there.
// ---------------------------------------------------------------------------
const FORCE_LOGIN_OVERLAY_SELECTOR = '.ikun-force-login-overlay';

function getPanelSyncLoginInfo(panel) {
  if (!panel || !panel.providerId) return null;
  const provider = getProviderById(panel.providerId);
  if (!provider) return null;
  const iframeSrc = panel.iframe?.src || '';
  let loginUrl = '';
  try {
    loginUrl = getProviderOpenUrl(provider, null, getPanelProviderMode(panel), {
      geminiAccountIndex: getPanelGeminiAccountIndex(panel)
    }) || provider.url || iframeSrc;
  } catch (_) {
    loginUrl = provider.url || iframeSrc;
  }
  if (panel.providerId === 'gemini') loginUrl = 'https://gemini.google.com/';
  return {
    providerId: panel.providerId,
    label: provider.name || panel.providerId,
    url: loginUrl
  };
}

function openPanelLoginInChrome(panel) {
  const info = getPanelSyncLoginInfo(panel);
  if (!info || !info.url) return;
  const bridge = window.__ikunNativePanelBridge;
  try {
    if (bridge && typeof bridge.openLoginInChrome === 'function') {
      bridge.openLoginInChrome({ providerId: info.providerId, label: info.label, url: info.url }).catch(() => {});
      return;
    }
  } catch (_) {}
  try {
    if (bridge && typeof bridge.openInChrome === 'function') {
      bridge.openInChrome(info.url).catch(() => {});
      return;
    }
  } catch (_) {}
  try { window.open(info.url, '_blank', 'noopener'); } catch (_) {}
}

function removePanelForceLoginOverlay(panel) {
  if (!panel) return;
  const panelEl = document.getElementById(panel.id);
  if (!panelEl) return;
  panelEl.querySelectorAll(FORCE_LOGIN_OVERLAY_SELECTOR).forEach((el) => el.remove());
}

function ensurePanelForceLoginOverlay(panel, attempt = 0) {
  removePanelForceLoginOverlay(panel);
  return null;
}

function isPanelOnErrorFrame(panel) {
  if (panel && (panel.frameErrorUrl || panel.authLoginRedirect)) return true;
  try {
    const liveUrl = panel?.iframe?.contentWindow?.location?.href || '';
    return /^chrome-error:\/\//i.test(liveUrl) || /^about:blank/i.test(liveUrl);
  } catch (_) {
    return false;
  }
}

function refreshPanelErrorOverlay(panel) {
  if (!panel) return;
  removePanelForceLoginOverlay(panel);
}

function clearPanelLoginBannerTimers(panel) {
  if (!panel) return;
  const timers = Array.isArray(panel._loginBannerTimers) ? panel._loginBannerTimers : [];
  for (const timer of timers) {
    try { clearTimeout(timer); } catch (_) {}
  }
  panel._loginBannerTimers = [];
}

function nextPanelLoginBannerToken(panel) {
  if (!panel) return 0;
  panel._loginBannerToken = (panel._loginBannerToken || 0) + 1;
  return panel._loginBannerToken;
}

function sendPanelForceLoginBanner(panel, show) {
  try {
    postToPanelFrame(panel, {
      context: 'multi-panel',
      type: 'IKUNCHAT_FORCE_LOGIN_BANNER',
      show: Boolean(show)
    });
  } catch (_) {}
}

function setPanelForceLoginBanner(panel, show) {
  if (!panel) return;
  clearPanelLoginBannerTimers(panel);
  panel.syncLoginForced = false;
  removePanelForceLoginOverlay(panel);
  try { sendPanelForceLoginBanner(panel, false); } catch (_) {}
}

function applySyncLoginBanners(providerIds) {
  for (const panel of panels) {
    if (!panel) continue;
    clearPanelLoginBannerTimers(panel);
    panel.syncLoginForced = false;
    removePanelForceLoginOverlay(panel);
  }
}

function handlePanelAttentionAction(panel) {
  if (!panel) return;
  scrollPanelToLeftEdge(panel.id);
}

function isCustomApiProvider(providerId) {
  const descriptor = getProviderDescriptor(providerId);
  return descriptor?.access === 'custom' && descriptor?.customKind === 'api';
}

function syncPanelResponseIndicator(panel, slow = panel?.responseSlow === true) {
  if (!panel) {
    return;
  }
  const selector = Array.from(document.querySelectorAll('.panel-selector'))
    .find((el) => el.dataset.panelId === panel.id);
  if (selector) {
    selector.classList.toggle('is-response-timeout', Boolean(slow));
  }
}

function clearPanelResponsePending(panelOrId) {
  const panelId = typeof panelOrId === 'string' ? panelOrId : panelOrId?.id;
  if (!panelId) {
    return;
  }
  const timerId = pendingResponseTimers.get(panelId);
  if (timerId) {
    clearTimeout(timerId);
    pendingResponseTimers.delete(panelId);
  }
  const panel = panels.find(candidate => candidate.id === panelId);
  if (!panel) {
    return;
  }
  panel.responsePendingStartedAt = 0;
  panel.responsePendingRequestId = null;
  panel.responseSlow = false;
  syncPanelResponseIndicator(panel, false);
}

function markPanelResponsePending(panelOrId, requestId = null) {
  const panel = typeof panelOrId === 'string'
    ? panels.find(candidate => candidate.id === panelOrId)
    : panelOrId;
  if (!panel) {
    return;
  }
  clearPanelResponsePending(panel.id);
  if (isCustomApiProvider(panel.providerId)) {
    return;
  }
  panel.responsePendingStartedAt = Date.now();
  panel.responsePendingRequestId = requestId || null;
  panel.responseSlow = false;
  const timerId = setTimeout(() => {
    if (pendingResponseTimers.get(panel.id) !== timerId) {
      return;
    }
    const livePanel = panels.find(candidate => candidate.id === panel.id);
    if (!livePanel || !livePanel.responsePendingStartedAt) {
      return;
    }
    livePanel.responseSlow = true;
    syncPanelResponseIndicator(livePanel, true);
  }, RESPONSE_TIMEOUT_WARNING_MS);
  pendingResponseTimers.set(panel.id, timerId);
  syncPanelResponseIndicator(panel, false);
}

function updatePanelSelectors() {
  const selectorsContainer = document.getElementById('panel-selectors');
  selectorsContainer.replaceChildren();

  const providerPanels = panels.filter(panel => getProviderById(panel.providerId));
  const hasOverflow = providerPanels.length > PANEL_SELECTOR_VISIBLE_LIMIT;
  if (!hasOverflow) {
    panelSelectorsExpanded = false;
  }

  const appendSelector = (panel, row) => {
    const provider = getProviderById(panel.providerId);
    if (!provider) return;

    const muted = isPanelMuted(panel.id);
    const selector = document.createElement('div');
    selector.className = muted ? 'panel-selector is-muted' : 'panel-selector';
    if (isPanelAttentionRequired(panel)) {
      selector.classList.add('is-verification-required');
    }
    if (panel.responseSlow) {
      selector.classList.add('is-response-timeout');
    }
    selector.dataset.panelId = panel.id;
    selector.dataset.muted = muted ? 'true' : 'false';

    const switchLabel = getLocalizedText('panelSwitchChipTitle', 'Switch to $1', [provider.name]);
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'panel-selector-toggle';
    toggleBtn.title = switchLabel;
    toggleBtn.setAttribute('aria-label', switchLabel);

    const icon = createProviderIconImage(provider, 'provider-icon');
    const nameSpan = document.createElement('span');
    nameSpan.className = 'panel-selector-name';
    nameSpan.textContent = provider.name;

    toggleBtn.append(icon, nameSpan);
    if (muted) {
      const muteIconTemplate = document.createElement('template');
      muteIconTemplate.innerHTML = CHIP_MUTED_ICON_SVG;
      toggleBtn.appendChild(muteIconTemplate.content.firstElementChild);
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (performance.now() - panelSelectorDragEndedAt < 300) return;
      scrollPanelToLeftEdge(panel.id);
    });

    const removeBtn = createIconButtonWithMarkup(
      'remove-panel',
      getLocalizedText('btnRemovePanelTitle', 'Remove panel'),
      '<span class="material-symbols-outlined">close</span>'
    );
    removeBtn.type = 'button';

    selector.append(toggleBtn, removeBtn);
    bindPanelSelectorDrag(selector, panel.id);

    // Remove button handler
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (performance.now() - panelSelectorDragEndedAt < 300) return;
      if (panels.length > 1) {
        removePanel(panel.id);
      } else {
        showToast(getLocalizedText('msgAtLeastOnePanelRequired', 'At least one panel is required'));
      }
    });

    row.appendChild(selector);
  };

  const createRow = () => {
    const row = document.createElement('div');
    row.className = 'panel-selector-row';
    return row;
  };

  const firstRow = createRow();
  providerPanels.slice(0, PANEL_SELECTOR_VISIBLE_LIMIT).forEach(panel => appendSelector(panel, firstRow));

  if (hasOverflow) {
    const overflowToggle = document.createElement('button');
    overflowToggle.type = 'button';
    overflowToggle.className = 'panel-selector-overflow-toggle';
    overflowToggle.setAttribute('aria-expanded', String(panelSelectorsExpanded));
    const overflowLabel = panelSelectorsExpanded
      ? getLocalizedText('panelSelectorsShowLess', 'Collapse panels')
      : getLocalizedText('panelSelectorsShowMore', 'Show remaining panels');
    overflowToggle.title = overflowLabel;
    overflowToggle.setAttribute('aria-label', overflowLabel);
    overflowToggle.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">expand_more</span>';
    if (providerPanels.slice(PANEL_SELECTOR_VISIBLE_LIMIT).some(panelNeedsLoginAttention)) {
      overflowToggle.classList.add('is-login-required-hidden');
    }
    overflowToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      panelSelectorsExpanded = !panelSelectorsExpanded;
      updatePanelSelectors();
    });
    firstRow.appendChild(overflowToggle);
  }
  selectorsContainer.appendChild(firstRow);

  if (hasOverflow && panelSelectorsExpanded) {
    const remainingPanels = providerPanels.slice(PANEL_SELECTOR_VISIBLE_LIMIT);
    for (let index = 0; index < remainingPanels.length; index += PANEL_SELECTOR_VISIBLE_LIMIT) {
      const extraRow = createRow();
      extraRow.classList.add('panel-selector-row-secondary');
      remainingPanels
        .slice(index, index + PANEL_SELECTOR_VISIBLE_LIMIT)
        .forEach(panel => appendSelector(panel, extraRow));
      selectorsContainer.appendChild(extraRow);
    }
  }

  updatePanelGridScrollTail();
}

async function saveProviderConfiguration({ forceOrderMerge = false } = {}) {
  const slots = panels.map((p) =>
    createPanelSlot(
      p.providerId,
      isGeminiProvider(p.providerId) ? getPanelGeminiAccountIndex(p) : null
    )
  );
  try {
    const availableProviderIds = new Set(
      (await getEnabledProviders()).map(({ id }) => id)
    );
    const existing = await chrome.storage.sync.get({
      multiPanelSlots: null,
      providerOrder: null,
      enabledProviders: null,
      multiPanelProviders: null
    });
    let previousSlots = null;
    if (Array.isArray(existing?.multiPanelSlots)) {
      previousSlots = existing.multiPanelSlots;
    } else if (Array.isArray(existing?.multiPanelProviders)) {
      const enabledSet = Array.isArray(existing?.enabledProviders)
        ? new Set(existing.enabledProviders)
        : null;
      previousSlots = existing.multiPanelProviders
        .filter((id) => !enabledSet || enabledSet.has(id) || !hasProviderDescriptor(id))
        .map((id) => createPanelSlot(id));
    }

    if (forceOrderMerge) {
      hasExternalOrderChange = false;
    }

    let slotsToSave = slots;
    if (
      hasExternalOrderChange &&
      !forceOrderMerge &&
      Array.isArray(existing?.providerOrder) &&
      existing.providerOrder.length > 0 &&
      slots.length > 1
    ) {
      const orderIndex = new Map();
      existing.providerOrder.forEach((id, idx) => {
        if (!orderIndex.has(id)) {
          orderIndex.set(id, idx);
        }
      });
      const openUnique = [];
      const seenOpen = new Set();
      for (const slot of slots) {
        if (!seenOpen.has(slot.providerId)) {
          seenOpen.add(slot.providerId);
          openUnique.push(slot.providerId);
        }
      }
      const externalUnique = [...openUnique].sort((a, b) => {
        const rankA = orderIndex.has(a) ? orderIndex.get(a) : Infinity;
        const rankB = orderIndex.has(b) ? orderIndex.get(b) : Infinity;
        if (rankA !== rankB) {
          return rankA - rankB;
        }
        return openUnique.indexOf(a) - openUnique.indexOf(b);
      });
      const relativeOrderDiffers = externalUnique.some((id, idx) => id !== openUnique[idx]);
      if (relativeOrderDiffers) {
        slotsToSave = slots
          .map((slot, originalIdx) => ({
            slot,
            originalIdx,
            rank: orderIndex.has(slot.providerId) ? orderIndex.get(slot.providerId) : Infinity
          }))
          .sort((a, b) => a.rank - b.rank || a.originalIdx - b.originalIdx)
          .map((entry) => entry.slot);
      }
    }

    const nextMultiPanelSlots = preserveForeignCustomSlots(
      slotsToSave,
      previousSlots,
      (id) => availableProviderIds.has(id)
    );
    const syncPayload = {
      multiPanelSlots: nextMultiPanelSlots,
      multiPanelLayout: currentLayout
    };
    if (!hasExternalOrderChange || forceOrderMerge) {
      const allKnownIds = listProviderDescriptors().map(({ id }) => id);
      const nextProviderOrder = mergeSlotsIntoProviderOrder(
        nextMultiPanelSlots,
        existing?.providerOrder,
        allKnownIds
      );
      syncPayload.providerOrder = nextProviderOrder;
      lastWrittenProviderOrderSignature = JSON.stringify(nextProviderOrder);
    }
    lastWrittenSlotsSignature = serializeSlotsSignature(nextMultiPanelSlots);
    await chrome.storage.sync.set(syncPayload);
  } catch (error) {
    console.error('Error saving provider configuration:', error);
  }
}

// ===== Message Broadcasting =====
function createFillActionRequestId() {
  fillActionRequestCounter += 1;
  return `fill-${Date.now()}-${fillActionRequestCounter}`;
}

function setSendStatus(text, className = 'send-status', { durationMs = 0 } = {}) {
  const statusEl = document.getElementById('send-status');
  if (!statusEl) {
    return;
  }
  if (sendStatusClearTimerId !== null) {
    clearTimeout(sendStatusClearTimerId);
    sendStatusClearTimerId = null;
  }
  statusEl.textContent = text;
  statusEl.className = className;
  if (durationMs > 0) {
    sendStatusClearTimerId = setTimeout(() => {
      sendStatusClearTimerId = null;
      statusEl.textContent = '';
      statusEl.className = 'send-status';
    }, durationMs);
  }
}

function updateActionButtons() {
  const fillBtn = document.getElementById('fill-input-btn');
  const sendBtn = document.getElementById('send-all-btn');
  const clearBtn = document.getElementById('clear-all-btn');
  const hintEl = document.getElementById('pending-submit-hint');

  const hasFailures = failedFillPanelIds.size > 0;
  const readyCount = readyToSubmitPanelIds.size;
  const totalPanels = getActivePanels(panels).length;
  const hasPendingSubmit = readyCount > 0 && totalPanels > 0;
  const isPartialReady = hasPendingSubmit && readyCount < totalPanels;

  if (fillBtn) {
    const text = fillBtn.querySelector('.btn-text');
    const fillLabel = hasFailures
      ? getLocalizedText('btnRetryFailed', 'Retry Failed')
      : getLocalizedText('btnFill', 'Fill');
    if (text) {
      text.textContent = fillLabel;
    }
    fillBtn.title = hasFailures
      ? getLocalizedText('btnRetryFailedPanels', 'Retry Failed Panels')
      : getLocalizedText('btnFillInputBoxes', 'Fill Input Boxes');
    fillBtn.setAttribute('aria-label', fillBtn.title);
    fillBtn.dataset.retryFailed = hasFailures ? 'true' : 'false';
  }

  if (sendBtn) {
    const text = sendBtn.querySelector('.btn-text');
    if (hasPendingSubmit) {
      const label = isPartialReady
        ? getLocalizedText('btnSubmitFilledPartial', 'Submit ($1/$2)', [String(readyCount), String(totalPanels)])
        : getLocalizedText('btnSubmitFilled', 'Submit');
      const title = isPartialReady
        ? getLocalizedText('btnSubmitFilledPartialTitle', 'Submit $1 of $2 filled panels', [String(readyCount), String(totalPanels)])
        : getLocalizedText('btnSubmitFilledTitle', 'Submit filled panels');
      if (text) {
        text.textContent = label;
      }
      sendBtn.title = title;
      sendBtn.setAttribute('aria-label', title);
      sendBtn.dataset.pendingSubmit = 'true';
      sendBtn.dataset.readyCount = String(readyCount);
    } else {
      if (text) {
        text.textContent = getLocalizedText('btnSendAllShort', 'Send All');
      }
      sendBtn.title = getLocalizedText('btnSendAll', 'Send to All');
      sendBtn.setAttribute('aria-label', sendBtn.title);
      sendBtn.dataset.pendingSubmit = 'false';
      sendBtn.dataset.readyCount = '0';
    }
  }

  if (clearBtn) {
    const isPartialClear = hasFailures && hasPendingSubmit;
    clearBtn.title = isPartialClear
      ? getLocalizedText('btnClearFailedAndDraftTitle', 'Clear draft & failed panels (keeps filled panels)')
      : getLocalizedText('btnClearAllTitle', 'Clear All Inputs');
    clearBtn.setAttribute('aria-label', clearBtn.title);
  }

  if (hintEl) {
    if (hasPendingSubmit) {
      if (hasFailures) {
        hintEl.textContent = getLocalizedText(
          'pendingSubmitHintPartial',
          '$1/$2 filled — click Submit to send ready panels, or Retry Failed',
          [String(readyCount), String(totalPanels)]
        );
        hintEl.dataset.partial = 'true';
      } else if (isPartialReady) {
        hintEl.textContent = getLocalizedText(
          'pendingSubmitHintReadyOnly',
          '$1/$2 panels ready — click Submit to send filled panels',
          [String(readyCount), String(totalPanels)]
        );
        hintEl.dataset.partial = 'false';
      } else {
        hintEl.textContent = getLocalizedText(
          'pendingSubmitHintAll',
          'Filled — verify uploads in each panel, then click Submit'
        );
        hintEl.dataset.partial = 'false';
      }
      hintEl.hidden = false;
    } else {
      hintEl.textContent = '';
      hintEl.dataset.partial = 'false';
      hintEl.hidden = true;
    }
  }
}

function clearPanelPendingSubmitState(panelId) {
  if (!panelId) {
    return;
  }
  textRetryState = null;
  const removedReady = readyToSubmitPanelIds.delete(panelId);
  const removedFailed = failedFillPanelIds.delete(panelId);
  const removedSubmitted = submittedPanelIds.delete(panelId);
  const removedPending = pendingFillAttachmentIdsByPanel.delete(panelId);
  const removedOutcome = Boolean(fillOutcomeState?.outcomes?.delete(panelId));
  if (readyToSubmitPanelIds.size === 0 && failedFillPanelIds.size === 0) {
    submittedPanelIds = new Set();
    fillOutcomeState = null;
    pendingSubmitCycleRatingRecorded = false;
  }
  if (removedReady || removedFailed || removedSubmitted || removedPending || removedOutcome) {
    updateActionButtons();
  }
}

function resetFillRetryState({ preservePendingSubmit = false } = {}) {
  fillPayloadRevision += 1;
  pendingFillAttachmentIdsByPanel = new Map();
  fillOutcomeState = null;
  textRetryState = null;
  failedFillPanelIds = new Set();
  if (!preservePendingSubmit) {
    readyToSubmitPanelIds = new Set();
    submittedPanelIds = new Set();
    pendingSubmitCycleRatingRecorded = false;
  }
  updateActionButtons();
}

function setFillRetryState(panelIds) {
  failedFillPanelIds = new Set(panelIds);
  updateActionButtons();
}

function countAttachmentKinds(items = []) {
  let imageCount = 0;
  let documentCount = 0;
  for (const item of items) {
    if (isDocumentAttachment(item)) {
      documentCount += 1;
    } else {
      imageCount += 1;
    }
  }
  return { imageCount, documentCount };
}

function serializeAttachmentForMessage(att) {
  if (isDocumentAttachment(att)) {
    return {
      id: att.id,
      kind: 'document',
      name: att.name,
      type: att.type,
      ext: att.ext,
      size: att.size,
      isPlainText: Boolean(att.isPlainText),
      bytes: att.bytes,
      ...(typeof att.textContent === 'string' ? { textContent: att.textContent } : {})
    };
  }
  return {
    id: att.id,
    kind: 'image',
    dataUrl: att.dataUrl,
    name: att.name,
    type: att.type,
    ext: att.ext,
    size: att.size
  };
}

function serializeLegacyImagesForMessage(items = []) {
  return items
    .filter(isImageAttachment)
    .map(img => ({
      id: img.id,
      dataUrl: img.dataUrl,
      name: img.name,
      type: img.type
    }));
}

// 模拟人工逐个发送：多面板自动提交时串行执行，并在两次提交之间加入随机停顿，
// 避免所有面板在同一瞬间并发触达平台风控。
function getHumanSendGapMs() {
  return 900 + Math.floor(Math.random() * 1900);
}

function waitHumanSendGap(ms = getHumanSendGapMs()) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function broadcastMessage(text, autoSubmit = true) {
  if (!broadcastGate.tryAcquire()) {
    return;
  }

  const sendBtn = document.getElementById('send-all-btn');
  const fillBtn = document.getElementById('fill-input-btn');

  cleanStalePanelRetryState(
    panels,
    pendingFillAttachmentIdsByPanel,
    failedFillPanelIds,
    readyToSubmitPanelIds,
    submittedPanelIds
  );

  const hasAttachments = uploadedAttachments.length > 0;
  const hasDocuments = uploadedAttachments.some(isDocumentAttachment);
  const hasFailedPanels = failedFillPanelIds.size > 0;
  const broadcastParams = getPanelBroadcastActionParams({
    hasImages: hasAttachments,
    hasAttachments,
    hasFailedPanels,
    autoSubmit
  });
  const { isFillAction, shouldAutoSubmit, action: broadcastAction, waitForActionResult } = broadcastParams;

  try {
    const activePanels = getActivePanels(panels);
    if (panels.length > 0 && activePanels.length === 0) {
      setSendStatus(
        getLocalizedText('msgAllPanelsMutedStatus', 'All panels are muted'),
        'send-status partial',
        { durationMs: 3000 }
      );
      showToast(
        getLocalizedText('msgAllPanelsMuted', 'All panels are muted. Unmute at least one panel to send.')
      );
      return;
    }

    // When panels are already filled and waiting for explicit submission,
    // clicking Send All / pressing Enter submits ONLY those ready panels
    // instead of running another fill pass (even after a partial failure).
    if (autoSubmit && readyToSubmitPanelIds.size > 0) {
      const submitTargets = getSubmitTargetPanels(panels, readyToSubmitPanelIds, mutedPanelIds);
      await triggerSendButtons({ targetPanels: submitTargets, fromPendingSubmit: true });
      return;
    }

    if (!text.trim() && !hasAttachments) {
      // If input is empty and autoSubmit is true, just trigger send buttons
      if (autoSubmit) {
        await triggerSendButtons({ fromPendingSubmit: false });
        return;
      }
      showToast(
        getLocalizedText('msgEnterMessageOrAttachment', 'Please enter a message or attach a file')
      );
      return;
    }

    // Filling focuses each provider's composer too. Keep the unified input
    // focused, or the next Enter lands in one panel and sends only there.
    const fillActionRequestId = isFillAction ? createFillActionRequestId() : null;
    const requestId = restoreUnifiedInputFocusAfterSend(
      shouldAutoSubmit ? getSendFocusTrackedPanelsWithFrames().filter(panel => !isPanelMuted(panel.id)) : [],
      fillActionRequestId || createSendFocusRequestId()
    );
    const unifiedInputAtStart = document.getElementById('unified-input');
    const inputValueAtStart = unifiedInputAtStart ? unifiedInputAtStart.value : '';
    const payloadRevisionAtStart = fillPayloadRevision;

    // Disable buttons during send
    sendBtn.disabled = true;
    fillBtn.disabled = true;
    setSendStatus(shouldAutoSubmit ? 'Sending...' : 'Filling...', 'send-status');

    const activePanelKey = activePanels.map(panel => panel.id).sort().join('\u0000');
    const isValidTextRetry = Boolean(
      !hasAttachments &&
      textRetryState &&
      textRetryState.text === text &&
      textRetryState.panelKey === activePanelKey &&
      textRetryState.failedPanelIds.size > 0
    );
    if (hasAttachments || (textRetryState && !isValidTextRetry)) {
      textRetryState = null;
    }

    let targetPanels = hasAttachments && failedFillPanelIds.size > 0
      ? getFillTargetPanels(panels, failedFillPanelIds, mutedPanelIds)
      : (isValidTextRetry
        ? getFillTargetPanels(panels, textRetryState.failedPanelIds, mutedPanelIds)
        : activePanels);
    if (targetPanels.length === 0 && !hasAttachments) {
      textRetryState = null;
      targetPanels = activePanels;
    }
    if (shouldAutoSubmit && !hasAttachments && targetPanels.length > 0) {
      notifyCompletionRoundStarted(targetPanels.map(panel => panel.id));
    }
    const preSkippedPanels = hasAttachments
      ? targetPanels.filter(panel => !supportsImageUpload(panel.providerId))
      : [];
    const previousFailedPanelIds = new Set(failedFillPanelIds);
    const attemptedAttachmentsByPanel = new Map();
    if (waitForActionResult) {
      targetPanels.forEach(panel => sendFocusFillingPanelIds.add(panel.id));
    }

    // Retry targeting reaches only failed panels; Send All in pending-submit state is handled above.
    const runPanelTask = (panel) => {
      const wasPanelFailed = previousFailedPanelIds.has(panel.id);
      const wasTextRetryPanel = Boolean(
        isValidTextRetry && textRetryState?.failedPanelIds?.has(panel.id)
      );
      const isPanelRetry = wasPanelFailed || wasTextRetryPanel;
      const panelSupportsAttachments = supportsImageUpload(panel.providerId);
      let panelAttachments = [];
      let fallbackAttachments = null;
      if (hasAttachments && panelSupportsAttachments) {
        if (wasPanelFailed && pendingFillAttachmentIdsByPanel.has(panel.id)) {
          const pendingIds = new Set(pendingFillAttachmentIdsByPanel.get(panel.id));
          panelAttachments = uploadedAttachments.filter(att => pendingIds.has(att.id));
          fallbackAttachments = uploadedAttachments;
        } else {
          panelAttachments = uploadedAttachments;
        }
      }
      attemptedAttachmentsByPanel.set(panel.id, panelAttachments);

      const releaseFocusTracking = () => {
        // Uploads can outlast the restore timers; hold focus until each
        // panel has finished filling.
        if (activeSendFocusRequestId === requestId && sendFocusFillingPanelIds.delete(panel.id)) {
          maybeStopSendFocusRestore();
        }
      };

      if (hasAttachments && !panelSupportsAttachments && !text.trim()) {
        return Promise.resolve({
          ok: true,
          skipped: true,
          panelId: panel.id,
          provider: panel.providerId,
          reason: 'unsupported',
          succeededImageIds: [],
          succeededAttachmentIds: [],
          skippedAttachments: uploadedAttachments.map(att => ({
            id: att.id,
            name: att.name,
            reason: 'unsupported'
          }))
        }).finally(releaseFocusTracking);
      }

      const timeoutItems = fallbackAttachments && fallbackAttachments.length > panelAttachments.length
        ? fallbackAttachments
        : panelAttachments;
      const counts = countAttachmentKinds(timeoutItems);
      const panelTimeoutMs = isFillAction
        ? getPanelActionResultTimeoutMs(counts)
        : (shouldAutoSubmit
          ? PANEL_TEXT_SEND_ACTION_RESULT_TIMEOUT_MS
          : PANEL_TEXT_FILL_ACTION_RESULT_TIMEOUT_MS);

      return sendToPanel(
        panel,
        text,
        panelAttachments,
        shouldAutoSubmit,
        requestId,
        isPanelRetry,
        panelTimeoutMs,
        {
          isFillAction,
          action: broadcastAction,
          waitForActionResult,
          fallbackAttachments
        }
      ).finally(releaseFocusTracking);
    };

    let panelResults;
    if (shouldAutoSubmit && targetPanels.length > 1) {
      panelResults = [];
      for (let index = 0; index < targetPanels.length; index += 1) {
        if (index > 0) {
          await waitHumanSendGap();
        }
        setSendStatus(`Sending... (${index + 1}/${targetPanels.length})`, 'send-status');
        try {
          panelResults.push({ status: 'fulfilled', value: await runPanelTask(targetPanels[index]) });
        } catch (error) {
          panelResults.push({ status: 'rejected', reason: error });
        }
      }
    } else {
      panelResults = await Promise.allSettled(targetPanels.map(panel => runPanelTask(panel)));
    }
    const rawNormalizedResults = normalizePanelResults(panelResults, targetPanels);
    const runtimeSkippedPanels = [];
    rawNormalizedResults.forEach(result => {
      if (!result?.panelId) return;
      const panel = panels.find(candidate => candidate.id === result.panelId);
      if (!panel) return;
      if (result.ok || result.skipped) {
        panel.sendError = null;
      } else if (result.reason !== 'unsupported' && result.reason !== 'type-not-accepted') {
        panel.sendError = { reason: result.reason || 'injection-error', at: Date.now() };
      }
    });
    updatePanelErrorButton();
    const normalizedResults = hasAttachments
      ? rawNormalizedResults.map(result => {
          if (
            result &&
            !result.ok &&
            (result.reason === 'unsupported' || result.reason === 'type-not-accepted') &&
            isCustomWebProvider(result.provider)
          ) {
            const panel = panels.find(candidate => candidate.id === result.panelId);
            if (panel && !preSkippedPanels.some(skipped => skipped.id === panel.id)) {
              runtimeSkippedPanels.push({ panel, skippedAttachments: result.skippedAttachments || [] });
            }
            return {
              ok: true,
              skipped: !text.trim(),
              panelId: result.panelId,
              provider: result.provider,
              reason: result.reason,
              succeededImageIds: result.succeededImageIds || [],
              succeededAttachmentIds: result.succeededAttachmentIds || result.succeededImageIds || [],
              ...(Array.isArray(result.skippedAttachments) && result.skippedAttachments.length > 0
                ? { skippedAttachments: result.skippedAttachments }
                : {})
            };
          }
          if (
            result &&
            result.ok &&
            (result.skipped === true || (Array.isArray(result.skippedAttachments) && result.skippedAttachments.length > 0))
          ) {
            const panel = panels.find(candidate => candidate.id === result.panelId);
            if (
              panel &&
              !preSkippedPanels.some(skipped => skipped.id === panel.id) &&
              !runtimeSkippedPanels.some(entry => entry.panel.id === panel.id)
            ) {
              runtimeSkippedPanels.push({ panel, skippedAttachments: result.skippedAttachments || [] });
            }
          }
          return result;
        })
      : rawNormalizedResults;

    if (hasAttachments) {
      if (fillPayloadRevision !== payloadRevisionAtStart) {
        setSendStatus('Input changed; fill again', 'send-status partial', { durationMs: 3000 });
        return;
      }

      normalizedResults.forEach(result => {
        if (!result?.panelId) return;
        const attempted = attemptedAttachmentsByPanel.get(result.panelId) || uploadedAttachments;
        const reportedAttemptedIds = Array.isArray(result.attemptedAttachmentIds) && result.attemptedAttachmentIds.length > 0
          ? result.attemptedAttachmentIds
          : result.attemptedImageIds;
        const attemptedIds = Array.isArray(reportedAttemptedIds) && reportedAttemptedIds.length > 0
          ? reportedAttemptedIds
          : (attempted.length > 0 ? attempted : uploadedAttachments).map(att => att.id);
        const reportedSucceededIds = Array.isArray(result.succeededAttachmentIds)
          ? result.succeededAttachmentIds
          : result.succeededImageIds;

        if (result.ok || result.skipped) {
          failedFillPanelIds.delete(result.panelId);
          pendingFillAttachmentIdsByPanel.delete(result.panelId);
        } else {
          failedFillPanelIds.add(result.panelId);
          const pendingIds = calculatePendingAttachmentIds(attemptedIds, reportedSucceededIds);
          pendingFillAttachmentIdsByPanel.set(result.panelId, pendingIds);
        }
      });

      // Retry Failed re-targets only failed panels; summarize and decide
      // clearing from every active panel's latest outcome for this payload revision.
      fillOutcomeState = mergePanelFillOutcomes(fillOutcomeState, {
        revision: fillPayloadRevision,
        panels: activePanels,
        results: normalizedResults
      });
      const mergedResults = [...fillOutcomeState.outcomes.values()];
      const summary = summarizeFillResults(activePanels, mergedResults, previousFailedPanelIds);
      const totalCount = activePanels.length;
      const { successfulCount, skippedCount, failedCount } = summary;
      const hasText = Boolean(text.trim());

      const allSkippedEntries = [
        ...preSkippedPanels.map(panel => ({ panel, skippedAttachments: [] })),
        ...runtimeSkippedPanels
      ];

      if (summary.allSkipped && !hasText) {
        setSendStatus('Skipped: unsupported document', 'send-status partial', { durationMs: 3000 });
        readyToSubmitPanelIds = new Set();
        submittedPanelIds = new Set();
        setFillRetryState([]);
        pendingFillAttachmentIdsByPanel.clear();
        showToast(
          getLocalizedText(
            'msgAllPanelsSkippedDocuments',
            'None of the active panels support the attached document(s).'
          )
        );
      } else {
        // Track cleanly filled panels that have not yet been submitted so
        // clicking Submit targets only ready panels and never re-submits done ones.
        readyToSubmitPanelIds = new Set(
          [...summary.succeededPanelIds].filter(panelId => !submittedPanelIds.has(panelId))
        );

        if (allSkippedEntries.length > 0) {
          const skippedLabels = allSkippedEntries.map(({ panel }) => {
            const baseName = getProviderById(panel.providerId)?.name || panel.providerId;
            if (isGoogleProvider(panel.providerId) && currentGoogleProviderMode === GOOGLE_PROVIDER_MODE_SEARCH) {
              return `${baseName} (Search)`;
            }
            return baseName;
          });
          const listStr = formatProviderList(skippedLabels, getSnapshotLocale());
          showToast(
            hasDocuments
              ? getLocalizedText('msgDocumentsSkippedForPanels', 'Skipped documents for: $1', [listStr])
              : getLocalizedText('msgImagesSkippedForPanels', 'Images were not sent to: $1', [listStr])
          );
        }

        if (summary.allSucceeded) {
          const statusText = skippedCount > 0
            ? `Filled ${successfulCount}/${totalCount} (${skippedCount} skipped)`
            : `Filled ${successfulCount} input${successfulCount > 1 ? 's' : ''}`;
          setSendStatus(statusText, 'send-status success', { durationMs: 3000 });
          setFillRetryState([]);
          pendingFillAttachmentIdsByPanel.clear();
        } else if (successfulCount > 0) {
          const statusText = failedCount > 0
            ? `Filled ${successfulCount}/${totalCount}; ${failedCount} failed`
            : `Filled ${successfulCount}/${totalCount}`;
          setSendStatus(statusText, 'send-status partial', { durationMs: 3000 });
          setFillRetryState(summary.failedPanelIds);
        } else if (failedCount > 0) {
          setSendStatus(
            `Fill failed: ${failedCount}/${totalCount} panels failed`,
            'send-status error',
            { durationMs: 3000 }
          );
          setFillRetryState(summary.failedPanelIds);
        } else {
          setSendStatus(
            `Filled 0/${totalCount}`,
            'send-status partial',
            { durationMs: 3000 }
          );
          setFillRetryState([]);
        }
      }

      if (failedCount > 0) {
        const resultsByPanelId = new Map(
          mergedResults.map(result => [result.panelId, result])
        );
        // chrome://extensions stringifies console arguments, so log plain
        // `provider:reason` text instead of objects ("[object Object]").
        const failedPanels = panels
          .filter(panel => summary.failedPanelIds.has(panel.id))
          .map(panel => `${panel.providerId}:${resultsByPanelId.get(panel.id)?.reason || 'injection-error'}`);
        console.warn(`[Multi-Panel] Attachment fill failed for panels: ${failedPanels.join(', ')}`);
      }

      if (successfulCount > 0) {
        rememberSnapshotPrompt(text);
      }

      if (shouldClearFillPayload(summary, { hasText })) {
        document.getElementById('unified-input').value = '';
        resizeTextarea();
        clearAllAttachments({ preservePendingSubmit: readyToSubmitPanelIds.size > 0 });
      }
      return;
    }

    // Count results (active panels only)
    const panelSuccessful = normalizedResults.filter(result => result.ok).length;
    const totalSuccessful = panelSuccessful;
    const totalCount = targetPanels.length;
    const failed = totalCount - totalSuccessful;
    const failedResults = normalizedResults.filter(result => !result?.ok);

    if (shouldAutoSubmit && !hasAttachments) {
      restrictCompletionRound(
        totalSuccessful > 0
          ? normalizedResults.filter(result => result?.ok && result.panelId).map(result => result.panelId)
          : []
      );
      normalizedResults
        .filter(result => result?.ok && result.panelId)
        .forEach(result => markPanelResponsePending(result.panelId, requestId));
    }

    // Update status
    if (failed === 0) {
      const statusText = shouldAutoSubmit
        ? `Sent to ${totalSuccessful} AI${totalSuccessful > 1 ? 's' : ''}`
        : `Filled ${totalSuccessful} input${totalSuccessful > 1 ? 's' : ''}`;
      setSendStatus(statusText, 'send-status success', { durationMs: 3000 });
    } else if (totalSuccessful > 0) {
      const statusText = shouldAutoSubmit
        ? `Sent to ${totalSuccessful}/${totalCount}; ${failed} failed`
        : `Filled ${totalSuccessful}/${totalCount}; ${failed} failed`;
      setSendStatus(statusText, 'send-status partial', { durationMs: 3000 });
    } else {
      setSendStatus(shouldAutoSubmit ? 'Failed to send' : 'Failed to fill', 'send-status error', { durationMs: 3000 });
    }

    if (failed > 0) {
      const failedDetails = failedResults.map(
        result => `${result.provider}:${result.reason || 'injection-error'}`
      );
      console.warn(
        `[Multi-Panel] ${shouldAutoSubmit ? 'Send' : 'Fill'} failed for panels: ${failedDetails.join(', ')}`
      );
    }

    if (shouldAutoSubmit && totalSuccessful > 0) {
      recordSendForRatingPrompt();
    }

    if (totalSuccessful > 0) {
      rememberSnapshotPrompt(text);
    }

    // Only clear unified input when every targeted panel succeeded AND the
    // user has not already started editing a new prompt while ACKs settled.
    // Track failed panels for partial or full failures (including 1x1)
    // only while the payload is unchanged so the next click retries only
    // panels that have not succeeded yet without duplicating retained drafts.
    const unifiedInput = document.getElementById('unified-input');
    const payloadUnchanged =
      fillPayloadRevision === payloadRevisionAtStart &&
      (!unifiedInput || unifiedInput.value === inputValueAtStart);
    if (failed === 0 && totalSuccessful > 0) {
      textRetryState = null;
      if (payloadUnchanged) {
        if (unifiedInput) {
          unifiedInput.value = '';
          resizeTextarea();
        }

        // Clear attachments after successful fill/send
        if (uploadedAttachments.length > 0) {
          clearAllAttachments();
        }
      }
    } else if (failed > 0 && payloadUnchanged) {
      // A real Send All still clears the text composer even when one panel
      // failed, as long as at least one panel received the message. Keeping the
      // old text in the box made successful sends look like they did nothing.
      const shouldClearSentText = shouldAutoSubmit && totalSuccessful > 0 && Boolean(inputValueAtStart.trim());
      if (shouldClearSentText) {
        textRetryState = null;
        if (unifiedInput) {
          unifiedInput.value = '';
          resizeTextarea();
        }
      } else {
        textRetryState = {
          text,
          panelKey: activePanelKey,
          failedPanelIds: new Set(failedResults.map(result => result.panelId).filter(Boolean))
        };
      }
    } else {
      textRetryState = null;
    }
  } catch (error) {
    console.error('Error in broadcastMessage:', error);
    setSendStatus('Error occurred', 'send-status error', { durationMs: 3000 });
  } finally {
    // Always re-enable buttons and release broadcast gate
    sendBtn.disabled = false;
    fillBtn.disabled = false;
    broadcastGate.release();
  }
}

export async function sendToPanel(
  panel,
  text,
  attachments = [],
  autoSubmit = true,
  requestId = null,
  isRetry = false,
  timeoutMs = 8000,
  options = {}
) {
  if (!panel.iframe || !panel.iframe.contentWindow) {
    return {
      ok: false,
      panelId: panel.id,
      provider: panel.providerId,
      reason: 'control-not-found',
      succeededImageIds: [],
      succeededAttachmentIds: []
    };
  }

  const isFillAction = options.isFillAction === true;
  const waitForActionResult = options.waitForActionResult === true;
  const action = options.action || (autoSubmit ? 'submit' : 'fill');
  const fallbackAttachments = Array.isArray(options.fallbackAttachments) && options.fallbackAttachments.length > 0
    ? options.fallbackAttachments
    : (Array.isArray(options.fallbackImages) && options.fallbackImages.length > 0
      ? options.fallbackImages
      : null);
  const expectedAttachmentIds = (fallbackAttachments || attachments).map(att => att.id).filter(Boolean);
  const includeAttachmentProtocol = attachments.length > 0 || Boolean(fallbackAttachments);

  const waiter = waitForActionResult
    ? createPanelActionResultWaiter({
      target: window,
      panel,
      requestId,
      expectedImageIds: expectedAttachmentIds,
      ...(includeAttachmentProtocol ? { expectedAttachmentIds } : {}),
      action,
      timeoutMs
    })
    : null;

  try {
    const messageType = determinePanelMessageType({ isFillAction });

    const attachmentsPayload = attachments.map(serializeAttachmentForMessage);
    const imagesPayload = serializeLegacyImagesForMessage(attachments);

    const fallbackAttachmentsPayload = waitForActionResult && fallbackAttachments
      ? fallbackAttachments.map(serializeAttachmentForMessage)
      : null;
    const fallbackImagesPayload = waitForActionResult && fallbackAttachments
      ? serializeLegacyImagesForMessage(fallbackAttachments)
      : null;

    postToPanelFrame(panel, {
      type: messageType,
      text,
      images: imagesPayload,
      ...(includeAttachmentProtocol ? { attachments: attachmentsPayload } : {}),
      ...(fallbackImagesPayload && fallbackImagesPayload.length > 0
        ? { fallbackImages: fallbackImagesPayload }
        : {}),
      ...(fallbackAttachmentsPayload ? { fallbackAttachments: fallbackAttachmentsPayload } : {}),
      autoSubmit,
      requestId,
      action: waitForActionResult ? action : undefined,
      retry: waitForActionResult && (isFillAction || isRetry) ? isRetry : undefined,
      providerMode: getPanelProviderMode(panel),
      context: 'multi-panel'
    });

    if (waiter) {
      return await waiter.promise;
    }

    return {
      ok: true,
      panelId: panel.id,
      provider: panel.providerId,
      succeededImageIds: expectedAttachmentIds,
      ...(includeAttachmentProtocol ? { succeededAttachmentIds: expectedAttachmentIds } : {})
    };
  } catch (error) {
    console.error(`Error sending to ${panel.providerId}:`, error);
    waiter?.cancel('injection-error');
    return waiter
      ? await waiter.promise
      : {
        ok: false,
        panelId: panel.id,
        provider: panel.providerId,
        reason: 'injection-error',
        succeededImageIds: [],
        ...(includeAttachmentProtocol ? { succeededAttachmentIds: [] } : {})
      };
  }
}

// Clear input boxes. During a partial attachment fill failure (some panels
// filled cleanly while others failed), the first click clears only the
// composer draft and failed panels so cleanly filled panels stay ready to
// submit; a second click clears all panels and exits pending-submit state.
async function clearAllInputs() {
  cleanStalePanelRetryState(
    panels,
    pendingFillAttachmentIdsByPanel,
    failedFillPanelIds,
    readyToSubmitPanelIds,
    submittedPanelIds
  );

  const activePanels = getActivePanels(panels);
  const isPartialFillClear = failedFillPanelIds.size > 0 && readyToSubmitPanelIds.size > 0;
  const targetPanels = isPartialFillClear
    ? activePanels.filter(panel => failedFillPanelIds.has(panel.id))
    : activePanels;

  // Clear unified input
  textRetryState = null;
  document.getElementById('unified-input').value = '';
  resizeTextarea();

  // Clear uploaded attachments (preserving ready panels on partial-failure clear)
  clearAllAttachments({ preservePendingSubmit: isPartialFillClear });

  // Send clear message to targeted panels only
  targetPanels.forEach(panel => {
    if (panel.iframe && panel.iframe.contentWindow) {
      postToPanelFrame(panel, {
        type: 'CLEAR_INPUT',
        clearImages: true,
        providerMode: getPanelProviderMode(panel),
        context: 'multi-panel'
      });
    }
  });
  showToast(
    isPartialFillClear
      ? getLocalizedText('msgClearedDraftAndFailedPanels', 'Cleared draft and failed panels; filled panels kept')
      : 'All inputs cleared'
  );
}

// ===== Store Rating Prompt =====

function setRatingBannerVisible(visible) {
  const banner = document.getElementById('rating-banner');
  if (banner) {
    banner.hidden = !visible;
  }
}

async function refreshRatingBanner(state) {
  try {
    setRatingBannerVisible(shouldShowRatingPromptForRuntime(state || await loadRatingPromptState()));
  } catch (error) {
    console.warn('[Multi-Panel] Failed to load rating prompt state:', error);
  }
}

// Counting is best effort: a storage failure must never affect sending.
function recordSendForRatingPrompt() {
  countSuccessfulSend()
    .then(refreshRatingBanner)
    .catch(error => console.warn('[Multi-Panel] Failed to count send for rating prompt:', error));
}

async function answerRatingPrompt(action) {
  setRatingBannerVisible(false);
  try {
    if (action === RATING_PROMPT_ACTIONS.RATE) {
      const reviewUrl = getRatingPromptReviewUrl();
      if (reviewUrl) {
        await chrome.tabs.create({ url: reviewUrl });
      }
    }
    await saveRatingPromptAction(action);
  } catch (error) {
    console.warn('[Multi-Panel] Failed to save rating prompt answer:', error);
  }
}

function setupRatingPrompt() {
  const buttons = {
    'rating-rate-btn': RATING_PROMPT_ACTIONS.RATE,
    'rating-later-btn': RATING_PROMPT_ACTIONS.LATER,
    'rating-never-btn': RATING_PROMPT_ACTIONS.NEVER
  };
  Object.entries(buttons).forEach(([id, action]) => {
    document.getElementById(id)?.addEventListener('click', () => answerRatingPrompt(action));
  });
  refreshRatingBanner();
}

// ===== Share Snapshot =====

// Prompt shown above the shared panels: the last one IkunChat sent or filled.
let lastSnapshotPrompt = '';
let currentSnapshot = null;
let isCapturingSnapshot = false;
// Captures behind the open dialog, by mode; title edits re-compose these.
const snapshotCaptures = new Map();
let snapshotMode = SNAPSHOT_MODES.FULL;
// Mode the dialog opens in: the last one picked, kept across sessions.
let preferredSnapshotMode = SNAPSHOT_MODES.FULL;
let preferredSnapshotModePromise = null;
let isPreferredSnapshotModeChosen = false;
const SNAPSHOT_MODE_STORAGE_KEY = 'shareSnapshotMode';
// Captures started before giving up on a window that keeps changing size.
const SNAPSHOT_LAYOUT_ATTEMPTS = 3;
// Tab sharing from an earlier snapshot, kept so Chrome asks only once.
let keptSnapshotSource = null;
let snapshotAbortController = null;
// Where the pointer was last seen, so a tab-sharing capture knows whether
// Chrome may draw it into the frames.
const pointerTracker = createPointerTracker();
let lastSnapshotProgress = null;
let snapshotRenderTimer = null;
let snapshotRenderSequence = 0;
// Latest render of the share image, which exports wait for.
let snapshotRender = Promise.resolve();
let snapshotIconPromise = null;
let snapshotHint = '';
let currentTabIdPromise = null;
const SNAPSHOT_TITLE_RENDER_DELAY_MS = 250;
// Set once captureVisibleTab worked in this tab. The activeTab grant then
// lasts for the life of the page, so the shortcut tip is no longer needed.
const SNAPSHOT_VISIBLE_TAB_FLAG = 'ikunchat.snapshotVisibleTabCaptured';

function rememberSnapshotPrompt(text) {
  if (typeof text === 'string' && text.trim()) {
    lastSnapshotPrompt = text;
  }
}

function getSnapshotPrompt() {
  return lastSnapshotPrompt || document.getElementById('unified-input')?.value || '';
}

/** Resolves with the mode picked last, read from storage the first time. */
function loadPreferredSnapshotMode() {
  if (!preferredSnapshotModePromise) {
    preferredSnapshotModePromise = chrome.storage.local.get(SNAPSHOT_MODE_STORAGE_KEY)
      .then(result => {
        const mode = result?.[SNAPSHOT_MODE_STORAGE_KEY];
        // A mode picked on this page meanwhile wins over the stored one.
        if (!isPreferredSnapshotModeChosen && Object.values(SNAPSHOT_MODES).includes(mode)) {
          preferredSnapshotMode = mode;
        }
      })
      .catch(error => {
        console.warn('[Multi-Panel] Failed to load the snapshot mode:', error);
      });
  }
  return preferredSnapshotModePromise.then(() => preferredSnapshotMode);
}

function savePreferredSnapshotMode(mode) {
  isPreferredSnapshotModeChosen = true;
  if (mode === preferredSnapshotMode) return;
  preferredSnapshotMode = mode;
  chrome.storage.local.set({ [SNAPSHOT_MODE_STORAGE_KEY]: mode }).catch(error => {
    console.warn('[Multi-Panel] Failed to save the snapshot mode:', error);
  });
}

function updateShareStreamStatus() {
  const status = document.getElementById('share-stream-status');
  if (status) status.hidden = !keptSnapshotSource?.isActive();
}

/** Sharing ended: from Stop, Chrome's own bar, or the shared tab going away. */
function handleSnapshotSharingEnded() {
  if (keptSnapshotSource && !keptSnapshotSource.isActive()) {
    keptSnapshotSource = null;
  }
  updateShareStreamStatus();
}

function stopSnapshotSharing() {
  keptSnapshotSource?.close();
  keptSnapshotSource = null;
  updateShareStreamStatus();
}

/**
 * Silent capture when this tab has the activeTab grant; otherwise the kept
 * tab sharing, or a new one that is then kept.
 */
async function openSnapshotSource() {
  const opened = await openTabCaptureSource({
    tabId: await getCurrentTabId(),
    keptSource: keptSnapshotSource,
    onEnded: handleSnapshotSharingEnded
  });
  if (opened.source.kind === TAB_CAPTURE_KINDS.DISPLAY_MEDIA) {
    keptSnapshotSource = opened.source;
  } else if (keptSnapshotSource) {
    // The grant lasts for the life of the page: sharing is no longer needed.
    stopSnapshotSharing();
  }
  updateShareStreamStatus();
  return opened;
}

function isStaleSnapshotSourceError(error) {
  return error instanceof TabCaptureError
    && (error.code === TAB_CAPTURE_ERRORS.ENDED || error.code === TAB_CAPTURE_ERRORS.WRONG_SURFACE);
}

/** Opens the capture source and gets it ready for a run. */
async function startSnapshotSource() {
  let opened = await openSnapshotSource();
  if (!opened.reused) return opened;
  try {
    await opened.source.start();
  } catch (error) {
    if (!isStaleSnapshotSourceError(error)) throw error;
    // Sharing ended since the last snapshot: ask again.
    stopSnapshotSharing();
    opened = await openSnapshotSource();
  }
  return opened;
}

function getCurrentTabId() {
  if (!currentTabIdPromise) {
    currentTabIdPromise = typeof chrome.tabs?.getCurrent === 'function'
      ? Promise.resolve(chrome.tabs.getCurrent()).then(tab => tab?.id ?? null).catch(() => null)
      : Promise.resolve(null);
  }
  return currentTabIdPromise;
}

async function loadSnapshotIcon() {
  const icon = new Image();
  icon.src = chrome.runtime.getURL('icons/icon-128.png');
  try {
    await icon.decode();
    return icon;
  } catch (error) {
    console.warn('[Multi-Panel] Failed to load the snapshot icon:', error);
    return null;
  }
}

function getSnapshotIcon() {
  if (!snapshotIconPromise) {
    snapshotIconPromise = loadSnapshotIcon();
  }
  return snapshotIconPromise;
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error('Could not encode the snapshot as PNG'));
      }
    }, 'image/png');
  });
}

function getSnapshotTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function getSnapshotPanels() {
  return getActivePanels(panels).map(panel => ({
    id: panel.id,
    name: getProviderById(panel.providerId)?.name || panel.providerId,
    iframe: panel.iframe,
    targetOrigins: getProviderFrameOrigins(panel.providerId),
    element: document.getElementById(panel.id),
    // Native WebContentsView panels (Qwen CN) have no iframe content script
    // channel for snapshot prepare/scroll; skip them instead of waiting for
    // timeouts on every stitch screen.
    snapshotStitch: isNativePanel(panel)
      ? false
      : getProviderDescriptor(panel.providerId)?.capabilities?.snapshotStitch !== false
  })).filter(panel => panel.element && panel.iframe);
}

function isShareModalOpen() {
  const modal = document.getElementById('share-modal');
  return Boolean(modal) && modal.style.display !== 'none';
}

function releaseSnapshotCapture(capture) {
  if (!capture?.content) return;
  if (typeof capture.content.close === 'function') {
    capture.content.close();
  } else {
    // Free the stitched canvas right away; it can be large.
    capture.content.width = 0;
    capture.content.height = 0;
  }
}

function clearSnapshotCaptures() {
  snapshotCaptures.forEach(releaseSnapshotCapture);
  snapshotCaptures.clear();
}

function setSnapshotCapture(mode, capture, { replaceAll = false } = {}) {
  if (replaceAll) {
    clearSnapshotCaptures();
  } else {
    releaseSnapshotCapture(snapshotCaptures.get(mode));
  }
  snapshotCaptures.set(mode, capture);
}

function updateSnapshotProgress(progress) {
  const text = document.getElementById('snapshot-progress-text');
  const bar = document.getElementById('snapshot-progress-bar');
  if (!text || !bar) return;
  lastSnapshotProgress = progress;
  if (!progress) {
    text.textContent = t('shareProgressPreparing');
    bar.removeAttribute('value');
    return;
  }
  const total = Math.max(progress.step, progress.total);
  text.textContent = t('shareProgressStep', [String(progress.step), String(total)]);
  bar.max = total;
  bar.value = progress.step;
}

/** Asks the user to keep the pointer still while a frame waits for it. */
function showSnapshotPointerWait(waiting) {
  const text = document.getElementById('snapshot-progress-text');
  if (!text) return;
  if (waiting) {
    text.textContent = t('shareProgressHoldPointer');
  } else {
    updateSnapshotProgress(lastSnapshotProgress);
  }
}

function setSnapshotBusy(busy) {
  document.body.classList.toggle('snapshot-capturing', busy);
  const shareBtn = document.getElementById('share-snapshot-btn');
  if (shareBtn) shareBtn.disabled = busy;
  document.querySelectorAll('.share-mode-btn, #share-download-btn, #share-copy-btn, #share-title-input')
    .forEach(element => {
      element.disabled = busy;
    });
  const progress = document.getElementById('snapshot-progress');
  if (progress) progress.hidden = !busy;
  if (busy) updateSnapshotProgress(null);
}

function updateShareModeButtons() {
  document.querySelectorAll('.share-mode-btn').forEach(button => {
    button.setAttribute('aria-checked', String(button.dataset.mode === snapshotMode));
  });
}

async function updateSnapshotHint({ source, fallbackReason }) {
  if (source.kind === TAB_CAPTURE_KINDS.VISIBLE_TAB) {
    sessionStorage.setItem(SNAPSHOT_VISIBLE_TAB_FLAG, '1');
    snapshotHint = '';
    return;
  }
  snapshotHint = '';
  if (fallbackReason !== TAB_CAPTURE_ERRORS.PERMISSION || sessionStorage.getItem(SNAPSHOT_VISIBLE_TAB_FLAG)) {
    return;
  }
  // The toolbar icon and its shortcut do nothing while the setting is off.
  if ((await getSetting('keyboardShortcutEnabled')) === false) {
    return;
  }
  let shortcut = '';
  try {
    shortcut = getExecuteActionShortcut(await chrome.commands.getAll());
  } catch (error) {
    // Without the commands API, point at the toolbar icon instead
  }
  snapshotHint = shortcut ? t('shareShortcutHint', [shortcut]) : t('shareToolbarHint');
}

// Names the panels whose answer is not shown whole, both in the dialog and in the image.
function getSnapshotCutNotes(capture) {
  const locale = getSnapshotLocale();
  const notes = [];
  if (capture.truncated.length) {
    notes.push(t('shareTruncatedNote', [formatProviderList(capture.truncated, locale)]));
  }
  if (capture.interrupted.length) {
    notes.push(t('shareInterruptedNote', [formatProviderList(capture.interrupted, locale)]));
  }
  return notes;
}

function updateShareNotes() {
  const hint = document.getElementById('share-capture-hint');
  const hintText = document.getElementById('share-capture-hint-text');
  if (hint && hintText) {
    hintText.textContent = snapshotHint;
    hint.hidden = !snapshotHint;
  }

  const notes = document.getElementById('share-capture-notes');
  const capture = snapshotCaptures.get(snapshotMode);
  if (!notes) return;
  const lines = [];
  if (capture?.outOfView.length) {
    lines.push(t('shareOutOfViewNote', [formatProviderList(capture.outOfView, getSnapshotLocale())]));
  }
  if (capture?.currentViewOnly.length) {
    lines.push(t('shareCurrentViewOnly', [formatProviderList(capture.currentViewOnly, getSnapshotLocale())]));
  }
  if (capture) {
    lines.push(...getSnapshotCutNotes(capture));
  }
  notes.textContent = lines.join('\n');
  notes.hidden = lines.length === 0;
}

function getSnapshotLocale() {
  return toLanguageTag(getTranslationLocale());
}

function setCurrentSnapshot(blob) {
  const fileName = currentSnapshot?.fileName || getSnapshotFileName(new Date());
  releaseCurrentSnapshot();
  currentSnapshot = { blob, url: URL.createObjectURL(blob), fileName };
  document.getElementById('share-preview').src = currentSnapshot.url;
}

async function renderSnapshot() {
  const capture = snapshotCaptures.get(snapshotMode);
  if (!capture) return;
  const sequence = ++snapshotRenderSequence;
  const icon = await getSnapshotIcon();
  const locale = getSnapshotLocale();
  const names = capture.names;
  const canvas = document.createElement('canvas');
  composeSnapshot(canvas, {
    content: capture.content,
    scale: capture.scale,
    title: document.getElementById('share-title-input')?.value || '',
    theme: capture.theme,
    showWatermark: capture.showWatermark,
    icon,
    labelText: t('shareSnapshotPromptLabel'),
    taglineText: t('shareSnapshotTagline'),
    captionText: t('shareSnapshotCaption'),
    sublineText: formatSnapshotSubline({
      providersText: names.length ? t('shareSnapshotSubline', [formatProviderList(names, locale)]) : '',
      date: capture.date,
      locale
    }),
    // The image has room for one line.
    noteText: getSnapshotCutNotes(capture).join(' · ')
  });
  const blob = await canvasToPngBlob(canvas);
  canvas.width = 0;
  canvas.height = 0;
  // A newer render (e.g. the next keystroke) wins.
  if (sequence !== snapshotRenderSequence) return;
  setCurrentSnapshot(blob);
  updateShareNotes();
}

/** Renders the share image now, instead of any render still scheduled. */
function startSnapshotRender() {
  clearTimeout(snapshotRenderTimer);
  snapshotRenderTimer = null;
  snapshotRender = renderSnapshot();
  return snapshotRender;
}

function scheduleSnapshotRender() {
  clearTimeout(snapshotRenderTimer);
  snapshotRenderTimer = setTimeout(() => {
    startSnapshotRender().catch(error => {
      console.warn('[Multi-Panel] Failed to update the snapshot:', error);
      showToast(t('shareCaptureFailed'));
    });
  }, SNAPSHOT_TITLE_RENDER_DELAY_MS);
}

/**
 * The share image as the dialog stands, e.g. with a title edit still waiting
 * for its render; null when the dialog was closed meanwhile. Rejects when
 * the latest render failed, rather than giving an older image.
 */
async function getUpToDateSnapshot() {
  if (snapshotRenderTimer !== null) {
    startSnapshotRender();
  }
  for (;;) {
    const render = snapshotRender;
    try {
      await render;
    } catch (error) {
      if (render === snapshotRender) throw error;
    }
    if (render === snapshotRender) return currentSnapshot;
  }
}

function releaseCurrentSnapshot() {
  if (currentSnapshot) {
    URL.revokeObjectURL(currentSnapshot.url);
    currentSnapshot = null;
  }
}

function openShareModal() {
  document.getElementById('share-modal').style.display = 'flex';
  updateShareModeButtons();
  updateShareStreamStatus();
}

/** Focus for the dialog once its buttons are enabled again. */
function focusShareModal({ wasOpen }) {
  if (!isShareModalOpen()) return;
  const modal = document.getElementById('share-modal');
  if (!wasOpen) {
    document.getElementById('share-copy-btn')?.focus();
  } else if (!modal.contains(document.activeElement)) {
    // The mode button that started the capture was disabled meanwhile.
    modal.querySelector('.share-mode-btn[aria-checked="true"]')?.focus();
  }
}

function closeShareModal() {
  const modal = document.getElementById('share-modal');
  if (!modal || modal.style.display === 'none') return;
  if (isCapturingSnapshot) return;
  modal.style.display = 'none';
  clearTimeout(snapshotRenderTimer);
  snapshotRenderTimer = null;
  snapshotRenderSequence += 1;
  document.getElementById('share-preview').removeAttribute('src');
  releaseCurrentSnapshot();
  clearSnapshotCaptures();
  snapshotHint = '';
  snapshotMode = preferredSnapshotMode;
}

function getCaptureErrorMessage(error) {
  if (error instanceof SnapshotCancelledError) return t('shareCaptureCancelled');
  if (error instanceof SnapshotLayoutChangedError) return t('shareCaptureLayoutChanged');
  if (error instanceof TabCaptureError) {
    if (error.code === TAB_CAPTURE_ERRORS.CANCELLED) return t('shareCaptureCancelled');
    if (error.code === TAB_CAPTURE_ERRORS.WRONG_SURFACE) return t('shareCaptureWrongSurface');
    if (error.code === TAB_CAPTURE_ERRORS.TAB_HIDDEN) return t('shareCaptureTabHidden');
  }
  return t('shareCaptureFailed');
}

function isSnapshotCancellation(error) {
  return error instanceof SnapshotCancelledError || error?.code === TAB_CAPTURE_ERRORS.CANCELLED;
}

/**
 * Captures the comparison in `mode` and shows it in the share dialog.
 * Must run straight from a user gesture: without the activeTab grant the
 * capture falls back to the Screen Capture API, which needs that gesture.
 * @param {string} mode - A SNAPSHOT_MODES value.
 * @param {object} [options]
 * @param {boolean} [options.refresh] - Drop the captures of other modes.
 */
async function captureSnapshot(mode, { refresh = false } = {}) {
  if (isCapturingSnapshot) return;
  if (panels.length > 0 && getActivePanels(panels).length === 0) {
    showToast(
      getLocalizedText('msgAllPanelsMutedShare', 'All panels are muted. Unmute at least one panel to share a snapshot.')
    );
    return;
  }
  // Exit single-panel maximize before measuring/capturing so sibling panels are visible.
  if (maximizedPanelId) {
    restoreMaximizedPanel();
  }
  isCapturingSnapshot = true;
  const controller = new AbortController();
  snapshotAbortController = controller;
  const wasOpen = isShareModalOpen();
  setSnapshotBusy(true);
  let source = null;
  let pointerGuard = null;
  try {
    const opened = await startSnapshotSource();
    source = opened.source;
    await updateSnapshotHint(opened);
    const hideCursor = source.kind === TAB_CAPTURE_KINDS.DISPLAY_MEDIA;
    document.documentElement.classList.toggle('snapshot-hide-cursor', hideCursor);
    const grid = document.getElementById('panel-grid');
    // CSS cannot hide the pointer from tab sharing: shield the panels and
    // take each frame once Chrome has stopped drawing it.
    pointerGuard = hideCursor
      ? createPointerGuard({ area: grid, tracker: pointerTracker, onWaitChange: showSnapshotPointerWait })
      : null;

    const theme = getSnapshotTheme();
    const showWatermark = false;
    const options = {
      source,
      grid,
      panels: getSnapshotPanels(),
      prompt: getSnapshotPrompt(),
      hideCursor,
      compact: mutedPanelIds.size > 0,
      beforeGrab: (signal) => pointerGuard?.waitUntilStill(signal),
      signal: controller.signal,
      onProgress: updateSnapshotProgress
    };
    const capture = () => (mode === SNAPSHOT_MODES.FULL
      ? captureFullAnswers({
        ...options,
        // Room for the frame, with the longest headline the title can take.
        getChromeHeight: (scale) => getSnapshotFrameChromeHeight({
          contentWidth: Math.round(grid.getBoundingClientRect().width * scale),
          scale,
          theme,
          showWatermark,
          titleLineCount: SNAPSHOT_MAX_PROMPT_LINES,
          hasSubline: true,
          sublineLineCount: SNAPSHOT_MAX_SUBLINE_LINES,
          hasNote: true
        })
      })
      : captureCurrentView(options));
    let result = null;
    for (let attempt = 1; !result; attempt += 1) {
      try {
        result = await capture();
      } catch (error) {
        if (!(error instanceof SnapshotLayoutChangedError) || attempt >= SNAPSHOT_LAYOUT_ATTEMPTS) {
          throw error;
        }
        // The panels moved or changed size under the capture: measure them again.
        console.info('[Multi-Panel] Layout changed during the snapshot, starting over');
      }
    }
    console.info('[Multi-Panel] Snapshot alignment:', JSON.stringify(result.alignment));

    setSnapshotCapture(mode, { ...result, theme, showWatermark, date: new Date() }, { replaceAll: refresh || !wasOpen });
    snapshotMode = mode;
    savePreferredSnapshotMode(mode);
    if (!wasOpen) {
      document.getElementById('share-title-input').value = normalizePromptText(getSnapshotPrompt());
    }
    await startSnapshotRender();
    openShareModal();
  } catch (error) {
    if (isSnapshotCancellation(error)) {
      console.info('[Multi-Panel] Snapshot cancelled');
    } else {
      console.warn('[Multi-Panel] Failed to create snapshot:', error);
    }
    showToast(getCaptureErrorMessage(error));
  } finally {
    document.documentElement.classList.remove('snapshot-hide-cursor');
    pointerGuard?.dispose();
    if (source && source === keptSnapshotSource) {
      // Paused until the next snapshot.
      source.stop().catch(error => console.warn('[Multi-Panel] Failed to pause tab sharing:', error));
    } else {
      source?.close();
    }
    updateShareStreamStatus();
    snapshotAbortController = null;
    isCapturingSnapshot = false;
    setSnapshotBusy(false);
    updateShareModeButtons();
    focusShareModal({ wasOpen });
  }
}

function cancelSnapshotCapture() {
  snapshotAbortController?.abort();
}

async function shareComparisonSnapshot() {
  return captureSnapshot(await loadPreferredSnapshotMode(), { refresh: true });
}

function selectSnapshotMode(mode) {
  if (isCapturingSnapshot || !Object.values(SNAPSHOT_MODES).includes(mode)) return;
  if (snapshotCaptures.has(mode)) {
    if (mode !== snapshotMode) {
      snapshotMode = mode;
      savePreferredSnapshotMode(mode);
      updateShareModeButtons();
      startSnapshotRender().catch(error => console.warn('[Multi-Panel] Failed to show the snapshot:', error));
    }
    return;
  }
  captureSnapshot(mode);
}

/** The toolbar icon, its shortcut or the context menu was used on this page. */
async function handleShareSnapshotRequest(payload = {}) {
  if (payload.tabId !== await getCurrentTabId() || isCapturingSnapshot) {
    return;
  }
  captureSnapshot(isShareModalOpen() ? snapshotMode : await loadPreferredSnapshotMode(), { refresh: true });
}

async function downloadCurrentSnapshot() {
  if (!currentSnapshot) return;
  let snapshot;
  try {
    snapshot = await getUpToDateSnapshot();
  } catch (error) {
    console.warn('[Multi-Panel] Failed to update the snapshot:', error);
    showToast(t('shareCaptureFailed'));
    return;
  }
  if (!snapshot) return;
  const link = document.createElement('a');
  link.href = snapshot.url;
  link.download = snapshot.fileName;
  link.click();
}

async function copyCurrentSnapshot() {
  if (!currentSnapshot) return;
  try {
    // Written right away, while the click still allows it; the image follows
    // once a pending title edit is drawn.
    const blob = getUpToDateSnapshot().then((snapshot) => {
      if (!snapshot) throw new Error('The share dialog was closed');
      return snapshot.blob;
    });
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
    showToast(t('shareCopied'));
  } catch (error) {
    console.warn('[Multi-Panel] Failed to copy snapshot:', error);
    showToast(t('shareCopyFailed'));
  }
}

function setupShareSnapshot() {
  const modal = document.getElementById('share-modal');
  document.getElementById('share-snapshot-btn')?.addEventListener('click', shareComparisonSnapshot);
  document.getElementById('close-share-modal')?.addEventListener('click', closeShareModal);
  document.getElementById('share-download-btn')?.addEventListener('click', downloadCurrentSnapshot);
  document.getElementById('share-copy-btn')?.addEventListener('click', copyCurrentSnapshot);
  document.getElementById('snapshot-cancel-btn')?.addEventListener('click', cancelSnapshotCapture);
  document.getElementById('share-stream-stop')?.addEventListener('click', () => {
    stopSnapshotSharing();
    document.getElementById('share-copy-btn')?.focus();
  });
  // Tab sharing ends with the page.
  window.addEventListener('pagehide', stopSnapshotSharing);
  document.getElementById('share-title-input')?.addEventListener('input', scheduleSnapshotRender);
  document.querySelectorAll('.share-mode-btn').forEach(button => {
    button.addEventListener('click', () => selectSnapshotMode(button.dataset.mode));
  });
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeShareModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (isCapturingSnapshot) {
      cancelSnapshotCapture();
    } else {
      closeShareModal();
    }
  });
  // Resolve early so the first shortcut press is matched without delay.
  getCurrentTabId();
  loadPreferredSnapshotMode().then(mode => {
    if (!isShareModalOpen()) snapshotMode = mode;
  });
}

// ===== Attachment Management (Images + Documents) =====

function showAttachmentValidationError(file, validationResult) {
  const fileName = file?.name || 'file';
  switch (validationResult?.errorCode) {
    case 'image-too-large':
      showToast(getLocalizedText('msgImageTooLarge', 'Image size must be less than 20MB'));
      break;
    case 'document-too-large':
      showToast(getLocalizedText('msgDocumentTooLarge', 'Document size must be less than 10MB'));
      break;
    case 'total-size-exceeded':
      showToast(
        getLocalizedText('msgAttachmentTotalSizeExceeded', 'Total attachment size cannot exceed 25MB')
      );
      break;
    case 'max-count':
      showToast(
        getLocalizedText('msgAttachmentMaxCount', 'Maximum $1 attachments allowed', [
          String(MAX_ATTACHMENT_COUNT)
        ])
      );
      break;
    case 'max-document-count':
      showToast(
        getLocalizedText('msgDocumentMaxCount', 'Maximum $1 documents allowed', [
          String(MAX_DOCUMENT_COUNT)
        ])
      );
      break;
    case 'invalid-file-content':
      showToast(
        getLocalizedText(
          'msgAttachmentInvalidContent',
          'File content does not match its format: $1',
          [fileName]
        )
      );
      break;
    default:
      showToast(
        getLocalizedText('msgAttachmentUnsupportedType', 'Unsupported file type: $1', [fileName])
      );
      break;
  }
}

async function addAttachment(file) {
  try {
    const validation = await validateAttachmentFile(file, uploadedAttachments);
    if (!validation.ok) {
      showAttachmentValidationError(file, validation);
      return false;
    }

    const attachmentId = Date.now().toString() + '_' + Math.random().toString(36).slice(2, 11);

    if (validation.kind === 'image') {
      // Read through a Blob carrying the normalized MIME so an empty or
      // non-canonical file.type still yields a `data:image/...` URL.
      const imageBlob = file.type === validation.mimeType
        ? file
        : file.slice(0, file.size, validation.mimeType);
      const dataUrl = await fileToDataUrl(imageBlob);
      uploadedAttachments.push({
        id: attachmentId,
        kind: 'image',
        name: file.name || 'image.png',
        type: validation.mimeType,
        ext: validation.ext,
        size: validation.size,
        dataUrl
      });
    } else {
      uploadedAttachments.push({
        id: attachmentId,
        kind: 'document',
        name: file.name || `document${validation.ext || '.txt'}`,
        type: validation.mimeType,
        ext: validation.ext,
        size: validation.size,
        isPlainText: validation.isPlainText,
        badge: validation.badge,
        badgeTone: validation.badgeTone,
        bytes: validation.bytes,
        ...(typeof validation.textContent === 'string'
          ? { textContent: validation.textContent }
          : {})
      });
    }

    resetFillRetryState();
    renderAttachmentPreviews();
    return true;
  } catch (error) {
    console.error('Error adding attachment:', error);
    showToast(getLocalizedText('msgAttachmentAddFailed', 'Failed to add attachment'));
    return false;
  }
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function removeAttachment(attachmentId) {
  uploadedAttachments = uploadedAttachments.filter(att => att.id !== attachmentId);
  resetFillRetryState();
  renderAttachmentPreviews();
}

function clearAllAttachments({ preservePendingSubmit = false } = {}) {
  uploadedAttachments = [];
  resetFillRetryState({ preservePendingSubmit });
  renderAttachmentPreviews();
}

function renderAttachmentPreviews() {
  const container = document.getElementById('image-preview-container');
  if (!container) {
    return;
  }
  // Build nodes instead of markup: the extension CSP blocks inline handlers,
  // and file names must never be parsed as HTML.
  container.replaceChildren(
    ...uploadedAttachments.map(att =>
      isDocumentAttachment(att)
        ? createDocumentPreviewChip(att)
        : createImagePreviewItem(att)
    )
  );
}

function createImagePreviewItem(img) {
  const item = document.createElement('div');
  item.className = 'image-preview-item';
  item.dataset.imageId = img.id;
  item.dataset.attachmentId = img.id;
  item.dataset.attachmentKind = 'image';

  const preview = document.createElement('img');
  preview.src = img.dataUrl;
  preview.alt = img.name;

  const removeLabel = getLocalizedText('ariaRemoveAttachment', 'Remove $1', [img.name]);
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'remove-image';
  removeButton.title = removeLabel;
  removeButton.setAttribute('aria-label', removeLabel);
  // Constant markup (no user data), kept as markup so icon-name tooling can find it.
  removeButton.innerHTML = '<span class="material-symbols-outlined">close</span>';
  removeButton.addEventListener('click', () => removeAttachment(img.id));

  item.append(preview, removeButton);
  return item;
}

function createDocumentPreviewChip(doc) {
  const badgeInfo = getAttachmentBadge(doc);
  const chip = document.createElement('div');
  chip.className = 'attachment-doc-chip';
  chip.dataset.attachmentId = doc.id;
  chip.dataset.attachmentKind = 'document';
  if (doc.ext) {
    chip.dataset.attachmentExt = doc.ext;
  }

  const badge = document.createElement('span');
  badge.className = `attachment-doc-badge attachment-doc-badge--${badgeInfo.tone}`;
  badge.setAttribute('aria-hidden', 'true');
  badge.textContent = badgeInfo.label;

  const meta = document.createElement('div');
  meta.className = 'attachment-doc-meta';

  const nameEl = document.createElement('span');
  nameEl.className = 'attachment-doc-name';
  nameEl.textContent = doc.name;
  nameEl.title = doc.name;

  const sizeEl = document.createElement('span');
  sizeEl.className = 'attachment-doc-size';
  sizeEl.textContent = formatFileSize(doc.size);

  meta.append(nameEl, sizeEl);

  const removeLabel = getLocalizedText('ariaRemoveAttachment', 'Remove $1', [doc.name]);
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'attachment-doc-remove';
  removeButton.title = removeLabel;
  removeButton.setAttribute('aria-label', removeLabel);
  // Constant markup (no user data), kept as markup so icon-name tooling can find it.
  removeButton.innerHTML = '<span class="material-symbols-outlined">close</span>';
  removeButton.addEventListener('click', () => removeAttachment(doc.id));

  chip.append(badge, meta, removeButton);
  return chip;
}

// Create new chat for all active (non-muted) panels
async function newChatAllProviders() {
  const activePanels = getActivePanels(panels);
  if (panels.length > 0 && activePanels.length === 0) {
    showToast(
      getLocalizedText('msgAllPanelsMuted', 'All panels are muted. Unmute at least one panel to send.')
    );
    return;
  }
  const newChatBtn = document.getElementById('new-chat-btn');
  resetFillRetryState();

  // Disable button during operation
  newChatBtn.disabled = true;

  if (isTemporaryChatModeEnabled) {
    startTemporaryChatActivationCycle();
  }

  activePanels.forEach(panel => {
    startFreshChatForPanel(panel, { preferInPageNewChat: true });
  });

  restoreUnifiedInputFocusAfterNewChat();
  showToast(getLocalizedText('msgNewChatAllCreated', 'New chat created for all AIs'));

  // Re-enable button
  setTimeout(() => {
    newChatBtn.disabled = false;
  }, 1000);
}

let pendingSinglePanelLoginSync = null;

function clearSinglePanelSyncBusy(btn) {
  if (!btn) return;
  btn.disabled = false;
  btn.classList.remove('is-busy');
}

// Sync Chrome login cookies/tokens for one AI panel only, then reload that panel.
async function syncSinglePanelLoginInfo(panelId, btn) {
  const panel = panels.find((p) => p && p.id === panelId);
  if (!panel) return;
  if (btn && btn.disabled) return;
  if (pendingSinglePanelLoginSync) {
    if (pendingSinglePanelLoginSync.timer) clearTimeout(pendingSinglePanelLoginSync.timer);
    clearSinglePanelSyncBusy(pendingSinglePanelLoginSync.button);
    pendingSinglePanelLoginSync = null;
  }
  if (btn) {
    btn.disabled = true;
    btn.classList.add('is-busy');
  }
  const providerId = panel.providerId;
  const hosts = getProviderMatchHosts(providerId);
  try {
    try {
      postToPanelFrame(panel, {
        context: 'multi-panel',
        type: 'IKUNCHAT_REFRESH_LOGIN_STATE'
      });
    } catch (_) {}
    await new Promise((resolve) => setTimeout(resolve, 350));
    try { syncPanelVerificationIndicator(panel); } catch (_) {}

    const bridge = window.__ikunNativePanelBridge;
    let syncRes = null;
    if (bridge && typeof bridge.requestChromeSync === 'function') {
      try {
        syncRes = await bridge.requestChromeSync({
          providerId,
          domains: hosts,
          promptOnUnlogged: false,
          singleProvider: true
        });
      } catch (_) {
        syncRes = null;
      }
    }
    if (!syncRes || !syncRes.ok) {
      showToast(getLocalizedText(
        'msgRefreshLoginNoPlugin',
        '未检测到 Chrome 登录同步插件，已刷新登录状态识别；请先在 Chrome 中启用“IkunChat 登录同步”插件后再同步。'
      ));
      clearSinglePanelSyncBusy(btn);
      return;
    }
    if (Number(syncRes.clientsConnected) === 0) {
      try {
        if (panel.loginRequired && typeof window.__ikunApplySyncLoginBanners === 'function') {
          window.__ikunApplySyncLoginBanners([providerId]);
        }
      } catch (_) {}
      showToast(getLocalizedText(
        'msgRefreshLoginNoPlugin',
        '未检测到 Chrome 登录同步插件，已刷新登录状态识别；请先在 Chrome 中启用“IkunChat 登录同步”插件后再同步。'
      ));
      clearSinglePanelSyncBusy(btn);
      return;
    }
    const pending = { panelId, providerId, hosts, button: btn, timer: null };
    pendingSinglePanelLoginSync = pending;
    pending.timer = setTimeout(() => {
      if (pendingSinglePanelLoginSync !== pending) return;
      pendingSinglePanelLoginSync = null;
      clearSinglePanelSyncBusy(btn);
      const target = panels.find((p) => p && p.id === panelId);
      if (target) {
        setPanelForceLoginBanner(target, false);
        reloadPanelIframe(target);
      }
    }, 5000);
  } catch (_) {
    clearSinglePanelSyncBusy(btn);
  }
}

// Re-detect each panel's login state right now, then ask the Chrome login-sync
// plugin to push the latest cookies / tokens.
async function refreshLoginStatusAndSync() {
  const btn = document.getElementById('refresh-login-btn');
  if (!btn || btn.disabled) return;
  if (pendingSinglePanelLoginSync) {
    if (pendingSinglePanelLoginSync.timer) clearTimeout(pendingSinglePanelLoginSync.timer);
    clearSinglePanelSyncBusy(pendingSinglePanelLoginSync.button);
    pendingSinglePanelLoginSync = null;
  }
  btn.disabled = true;
  btn.classList.add('is-busy');
  try {
    for (const p of panels) {
      try {
        postToPanelFrame(p, {
          context: 'multi-panel',
          type: 'IKUNCHAT_REFRESH_LOGIN_STATE'
        });
      } catch (_) {}
    }
    await new Promise((resolve) => setTimeout(resolve, 900));
    for (const p of panels) {
      try { syncPanelVerificationIndicator(p); } catch (_) {}
    }

    const bridge = window.__ikunNativePanelBridge;
    let syncRes = null;
    if (bridge && typeof bridge.requestChromeSync === 'function') {
      try {
        syncRes = await bridge.requestChromeSync({ promptOnUnlogged: true });
      } catch (_) {
        syncRes = null;
      }
    }
    if (syncRes && syncRes.ok && Number(syncRes.clientsConnected) === 0) {
      let status = [];
      try {
        status = window.__ikunGetSyncLoginStatus ? window.__ikunGetSyncLoginStatus() : [];
      } catch (_) {}
      const unlogged = (Array.isArray(status) ? status : [])
        .filter((it) => it && it.loginRequired)
        .map((it) => it.providerId);
      if (typeof window.__ikunApplySyncLoginBanners === 'function') {
        window.__ikunApplySyncLoginBanners(unlogged);
      }
      showToast(getLocalizedText(
        'msgRefreshLoginNoPlugin',
        '未检测到 Chrome 登录同步插件，已刷新登录状态识别；请先在 Chrome 中启用“IkunChat 登录同步”插件后再同步。'
      ));
    }
  } finally {
    setTimeout(() => {
      btn.disabled = false;
      btn.classList.remove('is-busy');
    }, 1200);
  }
}

function scheduleTemporaryChatRetry(panel, delay) {
  const timerId = setTimeout(() => {
    if (!tempChatPendingPanelIds.has(panel.id) || !panel.iframe || !panel.iframe.contentWindow) {
      return;
    }

    focusUnifiedInput({ force: true });
    postToPanelFrame(panel, {
      type: 'ENABLE_TEMP_CHAT',
      providerMode: getPanelProviderMode(panel),
      context: 'multi-panel'
    });
  }, delay);

  const timerIds = tempChatRetryTimerIds.get(panel.id) || [];
  timerIds.push(timerId);
  tempChatRetryTimerIds.set(panel.id, timerIds);
}

function scheduleTemporaryChatDeactivationRetry(panel, delay) {
  const timerId = setTimeout(() => {
    if (
      isTemporaryChatModeEnabled ||
      !tempChatDeactivationPendingPanelIds.has(panel.id) ||
      !panel.iframe ||
      !panel.iframe.contentWindow
    ) {
      return;
    }

    focusUnifiedInput({ force: true });
    postToPanelFrame(panel, {
      type: 'DISABLE_TEMP_CHAT',
      providerMode: getPanelProviderMode(panel),
      context: 'multi-panel'
    });
  }, delay);

  const timerIds = tempChatDeactivationRetryTimerIds.get(panel.id) || [];
  timerIds.push(timerId);
  tempChatDeactivationRetryTimerIds.set(panel.id, timerIds);
}

async function temporaryChatAllProviders() {
  const activePanels = getActivePanels(panels);
  if (panels.length > 0 && activePanels.length === 0) {
    showToast(
      getLocalizedText('msgAllPanelsMuted', 'All panels are muted. Unmute at least one panel to send.')
    );
    return;
  }
  resetFillRetryState();
  if (isTemporaryChatModeEnabled) {
    cancelTemporaryChatActivation({ restoreButton: false });
    startTemporaryChatDeactivationCycle();
    setTemporaryChatModeEnabled(false);
    setTemporaryChatButtonDisabled(true);

    activePanels.forEach(panel => {
      if (isPanelPendingCleanupBlocked(panel)) {
        return;
      }
      if (isTemporaryChatSupportedProvider(panel.providerId)) {
        if (isCustomWebProvider(panel.providerId)) {
          tempChatDeactivationPendingPanelIds.add(panel.id);
        }
        reloadPanelIframe(panel, getTemporaryChatNormalUrl(panel.providerId, panel));
        return;
      }

      postNewChatToPanel(panel, { reloadUrl: getTemporaryChatNormalUrl(panel.providerId, panel) });
    });

    restoreUnifiedInputFocusAfterNewChat();
    showToast(getLocalizedText('msgTempChatDisabled', 'Temporary chat disabled'));

    scheduleTemporaryChatButtonRestore();
    return;
  }

  cancelTemporaryChatDeactivation();
  setTemporaryChatModeEnabled(true);
  startTemporaryChatActivationCycle();

  activePanels.forEach(panel => {
    startFreshChatForPanel(panel);
  });

  restoreUnifiedInputFocusAfterNewChat();

  showToast(getLocalizedText('msgTempChatEnabled', 'Temporary chat enabled where supported'));
}

// Trigger send buttons only (no text injection) - used after Fill or pending attachment Submit
async function triggerSendButtons({ targetPanels = null, fromPendingSubmit = false } = {}) {
  const sendBtn = document.getElementById('send-all-btn');
  const fillBtn = document.getElementById('fill-input-btn');
  const effectivePanels = Array.isArray(targetPanels)
    ? getActivePanels(targetPanels)
    : getSubmitTargetPanels(panels, readyToSubmitPanelIds, mutedPanelIds);

  if (effectivePanels.length === 0) {
    if (panels.length > 0 && getActivePanels(panels).length === 0) {
      setSendStatus(
        getLocalizedText('msgAllPanelsMutedStatus', 'All panels are muted'),
        'send-status partial',
        { durationMs: 3000 }
      );
      showToast(
        getLocalizedText('msgAllPanelsMuted', 'All panels are muted. Unmute at least one panel to send.')
      );
    }
    return;
  }

  const trackedPanels = effectivePanels.filter(panel => (
    isSendFocusTrackedProvider(panel.providerId) &&
    panel.iframe &&
    panel.iframe.contentWindow
  ));
  const sendFocusRequestId = restoreUnifiedInputFocusAfterSend(trackedPanels);
  const unifiedInputAtStart = document.getElementById('unified-input');
  const inputValueAtStart = unifiedInputAtStart ? unifiedInputAtStart.value : '';

  notifyCompletionRoundStarted(effectivePanels.map(panel => panel.id));

  try {
    sendBtn.disabled = true;
    fillBtn.disabled = true;
    setSendStatus('Sending...', 'send-status');

    // Send TRIGGER_SEND message to targeted panels and collect real per-panel outcomes.
    // Multiple panels are submitted one at a time with a randomized human-like gap.
    const runSubmitTask = (panel) => {
      if (!panel.iframe || !panel.iframe.contentWindow) {
        return Promise.resolve({
          ok: false,
          panelId: panel.id,
          provider: panel.providerId,
          reason: 'control-not-found'
        });
      }

      const waiter = createPanelActionResultWaiter({
        target: window,
        panel,
        requestId: sendFocusRequestId,
        action: 'submit',
        timeoutMs: PANEL_SUBMIT_ACTION_RESULT_TIMEOUT_MS
      });

      try {
        postToPanelFrame(panel, {
          type: 'TRIGGER_SEND',
          requestId: sendFocusRequestId,
          providerMode: getPanelProviderMode(panel),
          context: 'multi-panel'
        });
        return waiter.promise;
      } catch (error) {
        console.error(`Error triggering send for ${panel.providerId}:`, error);
        waiter.cancel('injection-error');
        return waiter.promise;
      }
    };
    let settledResults;
    if (effectivePanels.length > 1) {
      settledResults = [];
      for (let index = 0; index < effectivePanels.length; index += 1) {
        await waitHumanSendGap(index === 0 ? 350 + Math.floor(Math.random() * 650) : getHumanSendGapMs());
        setSendStatus(`Sending... (${index + 1}/${effectivePanels.length})`, 'send-status');
        try {
          settledResults.push({ status: 'fulfilled', value: await runSubmitTask(effectivePanels[index]) });
        } catch (error) {
          settledResults.push({ status: 'rejected', reason: error });
        }
      }
    } else {
      await waitHumanSendGap(350 + Math.floor(Math.random() * 650));
      settledResults = await Promise.allSettled(effectivePanels.map(runSubmitTask));
    }

    const normalizedResults = normalizePanelResults(settledResults, effectivePanels);
    const summary = summarizeSubmitResults(effectivePanels, normalizedResults);

    for (const panelId of summary.succeededPanelIds) {
      readyToSubmitPanelIds.delete(panelId);
      submittedPanelIds.add(panelId);
    }
    if (summary.successfulCount > 0) {
      restrictCompletionRound(Array.from(summary.succeededPanelIds));
    } else {
      restrictCompletionRound([]);
    }
    summary.succeededPanelIds.forEach(panelId => {
      markPanelResponsePending(panelId, sendFocusRequestId);
    });

    // Count at most once per pending-submit fill cycle (never on empty-input triggers).
    const shouldCountForRating =
      fromPendingSubmit &&
      summary.successfulCount > 0 &&
      !pendingSubmitCycleRatingRecorded;
    if (shouldCountForRating) {
      pendingSubmitCycleRatingRecorded = true;
      recordSendForRatingPrompt();
    }

    if (readyToSubmitPanelIds.size === 0 && failedFillPanelIds.size === 0) {
      submittedPanelIds = new Set();
      fillOutcomeState = null;
      pendingSubmitCycleRatingRecorded = false;
    }
    // The pending-submit path has no text payload to clear afterwards, so
    // clear the unified composer here when at least one panel actually sent.
    if (
      summary.successfulCount > 0 &&
      unifiedInputAtStart &&
      unifiedInputAtStart.value === inputValueAtStart
    ) {
      unifiedInputAtStart.value = '';
      resizeTextarea();
    }
    updateActionButtons();

    if (summary.failedCount === 0) {
      setSendStatus(
        `Sent to ${summary.successfulCount} AI${summary.successfulCount > 1 ? 's' : ''}`,
        'send-status success',
        { durationMs: 3000 }
      );
    } else if (summary.successfulCount > 0) {
      setSendStatus(
        `Sent to ${summary.successfulCount}/${summary.totalCount}; ${summary.failedCount} failed`,
        'send-status partial',
        { durationMs: 3000 }
      );
    } else {
      setSendStatus(
        `Submit failed: ${summary.failedCount}/${summary.totalCount} panels failed`,
        'send-status error',
        { durationMs: 3000 }
      );
    }

    if (summary.failedCount > 0) {
      const failedPanels = effectivePanels
        .filter(panel => summary.failedPanelIds.has(panel.id))
        .map(panel => `${panel.providerId}:${summary.failedReasons.get(panel.id) || 'injection-error'}`);
      console.warn(`[Multi-Panel] Submit failed for panels: ${failedPanels.join(', ')}`);
    }
  } catch (error) {
    console.error('Error in triggerSendButtons:', error);
    setSendStatus('Error occurred', 'send-status error', { durationMs: 3000 });
  } finally {
    // Always re-enable buttons
    sendBtn.disabled = false;
    fillBtn.disabled = false;
  }
}

// ===== Panel Fit =====
function updatePanelFit(panel) {
  if (document.body.classList.contains('panel-width-sliding')) {
    return;
  }
  const container = panel.iframe?.parentElement;
  if (!container) {
    return;
  }
  // Google pages report fixed min-width wrappers; scaling the whole page down
  // to fit makes text render far smaller than a normal browser view. Google
  // layouts are responsive, so keep them at native size and let the iframe
  // scroll instead.
  const needed = panel.providerId === 'google' ? 0 : (panel.pageNeededWidth || 0);
  panel.fit = updatePanelFitState(panel.fit || createPanelFitState(), {
    available: container.clientWidth,
    needed,
    now: performance.now()
  });
  applyPanelFitScale(panel.iframe, getPanelFitScale(panel.fit));
}

// ===== Layout Management =====
function setLayout(layout) {
  if (!LAYOUT_PANEL_COUNTS[layout]) return;

  if (maximizedPanelId) {
    restoreMaximizedPanel();
  }

  currentLayout = layout;

  const panelGrid = document.getElementById('panel-grid');
  panelGrid.className = `layout-${layout}`;

  // Update layout button active states
  document.querySelectorAll('.layout-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.layout === layout);
  });

  // Adjust panel count if needed
  const targetCount = LAYOUT_PANEL_COUNTS[layout];
  adjustPanelCount(targetCount).then(() => {
    updatePanelGridScrollTail();
    syncPanelGridScrollTrust();
  }).catch(() => {});

  // Save layout
  saveProviderConfiguration();

  // Close modal
  closeLayoutModal();
}

async function adjustPanelCount(targetCount) {
  const enabledProviders = await getEnabledProviders();
  const maxAllowedCount = Math.min(targetCount, MAX_PANELS, enabledProviders.length);

  // Remove excess panels
  while (panels.length > maxAllowedCount) {
    const panel = panels[panels.length - 1];
    removePanel(panel.id);
  }

  // Add missing panels
  while (panels.length < maxAllowedCount) {
    // Find a provider not already in use
    const usedProviders = panels.map(p => p.providerId);
    const availableProvider = enabledProviders.find(p => !usedProviders.includes(p.id));

    if (availableProvider) {
      await addPanel(availableProvider.id);
    }
  }
}

// ===== Prompt Library =====
let currentPromptFilter = 'recent'; // 'recent', 'favorites', 'all'
let currentCategoryFilter = '';
let selectedPromptForVariables = null;

async function loadPromptLibrary() {
  await loadCategoryFilter();
  await renderPromptList();
}

async function loadCategoryFilter() {
  const categorySelect = document.getElementById('prompt-category-filter');
  if (!categorySelect) return;

  try {
    const prompts = await getAllPrompts();
    const categories = [...new Set(prompts.map(p => p.category).filter(Boolean))];

    categorySelect.innerHTML = `<option value="">${escapeHtml(getLocalizedText('labelAllCategories', 'All Categories'))}</option>` +
      categories.map(cat => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('');
  } catch (error) {
    console.error('Error loading categories:', error);
  }
}

async function renderPromptList(searchQuery = '') {
  const promptList = document.getElementById('prompt-list-modal');

  try {
    let prompts;

    if (searchQuery) {
      prompts = await searchPrompts(searchQuery);
    } else if (currentPromptFilter === 'recent') {
      prompts = await getRecentlyUsedPrompts(20);
      // If no recent prompts, fall back to all
      if (prompts.length === 0) {
        prompts = await getAllPrompts();
      }
    } else if (currentPromptFilter === 'favorites') {
      prompts = await getFavoritePrompts();
    } else {
      prompts = await getAllPrompts();
    }

    // Apply category filter
    if (currentCategoryFilter) {
      prompts = prompts.filter(p => p.category === currentCategoryFilter);
    }

    if (prompts.length === 0) {
      promptList.innerHTML = `
        <div class="prompt-empty">
          <span class="material-symbols-outlined">auto_awesome</span>
          <p>${escapeHtml(searchQuery ? getLocalizedText('promptNoMatch', 'No matching prompts') : getLocalizedText('promptNoAvailable', 'No prompts available'))}</p>
        </div>
      `;
      return;
    }

    promptList.innerHTML = prompts.slice(0, 30).map(prompt => `
      <div class="prompt-item-modal" data-id="${prompt.id}">
        ${prompt.isFavorite ? '<div class="prompt-item-favorite"><span class="material-symbols-outlined filled">star</span></div>' : ''}
        <div class="prompt-item-modal-title">${escapeHtml(prompt.title)}</div>
        <div class="prompt-item-modal-preview">${escapeHtml(prompt.content.substring(0, 150))}${prompt.content.length > 150 ? '...' : ''}</div>
        <div class="prompt-item-meta-row">
          ${prompt.category ? `<span class="prompt-item-category">${escapeHtml(prompt.category)}</span>` : ''}
          ${prompt.variables && prompt.variables.length > 0 ? `
            <div class="prompt-item-variables">
              ${prompt.variables.slice(0, 3).map(v => `<span class="prompt-variable-tag">{${escapeHtml(v)}}</span>`).join('')}
              ${prompt.variables.length > 3 ? `<span class="prompt-variable-tag">+${prompt.variables.length - 3}</span>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    // Add click handlers
    promptList.querySelectorAll('.prompt-item-modal').forEach(item => {
      item.addEventListener('click', async () => {
        const promptId = parseInt(item.dataset.id);
        const prompt = prompts.find(p => p.id === promptId);
        if (prompt) {
          await selectPrompt(prompt);
        }
      });
      
      // Double click to edit
      item.addEventListener('dblclick', async () => {
        const promptId = parseInt(item.dataset.id);
        openPromptEditor(promptId);
      });
    });
  } catch (error) {
    console.error('Error loading prompts:', error);
    promptList.innerHTML = `<div class="prompt-empty">${escapeHtml(getLocalizedText('promptLoadFailed', 'Failed to load prompts'))}</div>`;
  }
}

async function selectPrompt(prompt) {
  // Record usage
  try {
    await recordPromptUsage(prompt.id);
  } catch (error) {
    console.error('Error recording prompt usage:', error);
  }

  // Check if prompt has variables
  if (prompt.variables && prompt.variables.length > 0) {
    selectedPromptForVariables = prompt;
    showVariableModal(prompt);
  } else {
    applyPromptToInput(prompt.content);
    closePromptModal();
  }
}

function showVariableModal(prompt) {
  const modal = document.getElementById('variable-modal');
  const inputsContainer = document.getElementById('variable-inputs');

  inputsContainer.innerHTML = prompt.variables.map(variable => `
    <div class="variable-input-group">
      <label for="var-${escapeHtml(variable)}">${escapeHtml(variable)}</label>
      <input type="text" id="var-${escapeHtml(variable)}" data-variable="${escapeHtml(variable)}" placeholder="${escapeHtml(getLocalizedText('placeholderVariableValue', 'Enter value for $1', [variable]))}">
    </div>
  `).join('');

  modal.style.display = 'flex';

  // Focus first input
  const firstInput = inputsContainer.querySelector('input');
  if (firstInput) {
    setTimeout(() => firstInput.focus(), 100);
  }
}

function applyVariables() {
  if (!selectedPromptForVariables) return;

  let content = selectedPromptForVariables.content;
  const inputs = document.querySelectorAll('#variable-inputs input');

  inputs.forEach(input => {
    const variable = input.dataset.variable;
    const value = input.value || `{${variable}}`;
    // Replace all occurrences of {variable}
    const regex = new RegExp(`\\{${variable}\\}`, 'g');
    content = content.replace(regex, value);
  });

  applyPromptToInput(content);
  closeVariableModal();
  closePromptModal();
  selectedPromptForVariables = null;
}

function applyPromptToInput(content) {
  const input = document.getElementById('unified-input');
  input.value = content;
  resetFillRetryState();
  resizeTextarea();
  input.focus();
}

function closeVariableModal() {
  document.getElementById('variable-modal').style.display = 'none';
  selectedPromptForVariables = null;
}

async function searchPromptLibrary(query) {
  await renderPromptList(query);
}

// ===== Event Listeners =====
function setupEventListeners() {
  const layoutBtn = document.getElementById('layout-btn');
  if (!layoutBtn) return;

  // Layout button
  layoutBtn.addEventListener('click', openLayoutModal);
  document.getElementById('close-layout-modal')?.addEventListener('click', closeLayoutModal);

  // Layout options
  document.querySelectorAll('.layout-option').forEach(btn => {
    btn.addEventListener('click', () => setLayout(btn.dataset.layout));
  });

  // Add panel button
  const addPanelBtn = document.getElementById('add-panel-btn');
  setupPanelErrorMenu();
  if (addPanelBtn) {
    addPanelBtn.setAttribute('aria-haspopup', 'menu');
    addPanelBtn.setAttribute('aria-expanded', 'false');
    addPanelBtn.addEventListener('click', showAddPanelMenu);
    addPanelBtn.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' && !document.querySelector('.add-panel-menu')) {
        event.preventDefault();
        showAddPanelMenu();
      }
    });
  }

  // One-click conversation export button is wired by setupConversationExport().

  // Refresh login status button (re-detect login state + sync from Chrome)
  const refreshLoginBtn = document.getElementById('refresh-login-btn');
  if (refreshLoginBtn) {
    const preserveRefreshLoginButtonFocus = (event) => {
      event.preventDefault();
    };
    refreshLoginBtn.addEventListener('pointerdown', preserveRefreshLoginButtonFocus);
    refreshLoginBtn.addEventListener('mousedown', preserveRefreshLoginButtonFocus);
    refreshLoginBtn.addEventListener('click', refreshLoginStatusAndSync);
  }

  // New Chat button
  const newChatBtn = document.getElementById('new-chat-btn');
  const preserveNewChatButtonFocus = (event) => {
    event.preventDefault();
  };
  newChatBtn.addEventListener('pointerdown', preserveNewChatButtonFocus);
  newChatBtn.addEventListener('mousedown', preserveNewChatButtonFocus);
  newChatBtn.addEventListener('click', newChatAllProviders);

  // Temporary Chat button
  const temporaryChatBtn = document.getElementById('temporary-chat-btn');
  if (temporaryChatBtn) {
    const preserveTemporaryChatButtonFocus = (event) => {
      event.preventDefault();
    };
    temporaryChatBtn.addEventListener('pointerdown', preserveTemporaryChatButtonFocus);
    temporaryChatBtn.addEventListener('mousedown', preserveTemporaryChatButtonFocus);
    temporaryChatBtn.addEventListener('click', temporaryChatAllProviders);
  }

  // Settings button
  document.getElementById('settings-btn').addEventListener('click', () => {
    chrome.runtime.openOptionsPage();
  });

  // Toggle open mode button
  const toggleModeBtn = document.getElementById('toggle-open-mode-btn');
  if (toggleModeBtn) {
    toggleModeBtn.addEventListener('click', toggleOpenMode);
  }

  // Prompt library button
  document.getElementById('prompt-library-btn').addEventListener('click', openPromptModal);
  document.getElementById('close-prompt-modal').addEventListener('click', closePromptModal);

  // Unified attachment upload button (images + documents)
  const imageUploadBtn = document.getElementById('image-upload-btn');
  const imageFileInput = document.getElementById('image-file-input');
  const inputWrapper = document.querySelector('.input-wrapper');

  imageUploadBtn.addEventListener('click', () => {
    imageFileInput.click();
  });

  imageFileInput.addEventListener('change', async (e) => {
    const files = Array.from(e.target.files || []);
    for (const file of files) {
      await addAttachment(file);
    }
    // Clear input to allow re-uploading the same file
    e.target.value = '';
  });

  // Drag and drop support (mixed images + documents)
  inputWrapper.addEventListener('dragover', (e) => {
    e.preventDefault();
    inputWrapper.classList.add('drag-over');
  });

  inputWrapper.addEventListener('dragleave', (e) => {
    e.preventDefault();
    inputWrapper.classList.remove('drag-over');
  });

  inputWrapper.addEventListener('drop', async (e) => {
    e.preventDefault();
    inputWrapper.classList.remove('drag-over');

    const files = Array.from(e.dataTransfer?.files || []);
    for (const file of files) {
      await addAttachment(file);
    }
  });

  // Prompt search
  const promptSearch = document.getElementById('prompt-search');
  let searchTimeout;
  promptSearch.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      const query = e.target.value.trim();
      if (query) {
        searchPromptLibrary(query);
      } else {
        renderPromptList();
      }
    }, 300);
  });

  // Prompt category filter
  const categoryFilter = document.getElementById('prompt-category-filter');
  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      currentCategoryFilter = e.target.value;
      renderPromptList();
    });
  }

  // Prompt filter buttons
  const favoritesBtn = document.getElementById('prompt-favorites-btn');
  if (favoritesBtn) {
    favoritesBtn.addEventListener('click', () => {
      currentPromptFilter = currentPromptFilter === 'favorites' ? 'all' : 'favorites';
      favoritesBtn.classList.toggle('active', currentPromptFilter === 'favorites');
      document.getElementById('prompt-recent-btn')?.classList.remove('active');
      renderPromptList();
    });
  }

  const recentBtn = document.getElementById('prompt-recent-btn');
  if (recentBtn) {
    recentBtn.addEventListener('click', () => {
      currentPromptFilter = currentPromptFilter === 'recent' ? 'all' : 'recent';
      recentBtn.classList.toggle('active', currentPromptFilter === 'recent');
      document.getElementById('prompt-favorites-btn')?.classList.remove('active');
      renderPromptList();
    });
  }

  // Variable modal
  document.getElementById('close-variable-modal')?.addEventListener('click', closeVariableModal);
  document.getElementById('cancel-variable-btn')?.addEventListener('click', closeVariableModal);
  document.getElementById('apply-variable-btn')?.addEventListener('click', applyVariables);

  // Variable modal outside click
  document.getElementById('variable-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'variable-modal') {
      closeVariableModal();
    }
  });

  // Clear All button
  document.getElementById('clear-all-btn').addEventListener('click', () => {
    clearAllInputs();
  });

  // Fill Input Boxes button (no auto-send)
  document.getElementById('fill-input-btn').addEventListener('click', () => {
    const input = document.getElementById('unified-input');
    broadcastMessage(input.value, false);
  });

  const sendAllBtn = document.getElementById('send-all-btn');
  const preserveSendAllButtonFocus = (event) => {
    event.preventDefault();
  };

  sendAllBtn.addEventListener('pointerdown', preserveSendAllButtonFocus);
  sendAllBtn.addEventListener('mousedown', preserveSendAllButtonFocus);

  // Send All button (fill + auto-send)
  sendAllBtn.addEventListener('click', () => {
    const input = document.getElementById('unified-input');
    broadcastMessage(input.value, true);
  });

  // Input textarea
  const inputTextarea = document.getElementById('unified-input');
  let isInputComposing = false;
  inputTextarea.addEventListener('input', () => {
    resetFillRetryState();
    resizeTextarea();
  });
  inputTextarea.addEventListener('compositionstart', () => {
    isInputComposing = true;
  });
  inputTextarea.addEventListener('compositionend', () => {
    isInputComposing = false;
  });
  inputTextarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      if (isInputComposing || e.isComposing) {
        return;
      }
      e.preventDefault();
      broadcastMessage(inputTextarea.value);
    }
  });

  // Paste attachment support (images + copied documents from file manager; plain text unaffected)
  inputTextarea.addEventListener('paste', async (e) => {
    const clipboardData = e.clipboardData;
    if (!clipboardData) {
      return;
    }
    const pastedFiles = [];
    const seen = new Set();
    const pushUnique = (file) => {
      if (!file) return;
      const key = `${file.name}:${file.size}:${file.type}`;
      if (!seen.has(key)) {
        seen.add(key);
        pastedFiles.push(file);
      }
    };

    for (const item of Array.from(clipboardData.items || [])) {
      if (item.kind === 'file') {
        pushUnique(item.getAsFile());
      }
    }
    for (const file of Array.from(clipboardData.files || [])) {
      pushUnique(file);
    }

    if (pastedFiles.length === 0) {
      return;
    }

    e.preventDefault();
    for (const file of pastedFiles) {
      await addAttachment(file);
    }
  });

  // Prevent iframes from stealing focus from unified input during page load.
  // Also active during post-send and post-new-chat restore windows.
  inputTextarea.addEventListener('blur', () => {
    if (shouldPreserveUnifiedInputFocus()) {
      focusUnifiedInput();
    }
  });

  const cancelNewChatFocusRestoreOnUserIntent = (event) => {
    if (!isRestoringFocusAfterNewChat) {
      return;
    }

    if (isUnifiedInputOrNewChatControl(event.target)) {
      return;
    }

    cancelUnifiedInputFocusRestore();
  };

  document.addEventListener('pointerdown', cancelNewChatFocusRestoreOnUserIntent, true);
  document.addEventListener('mousedown', cancelNewChatFocusRestoreOnUserIntent, true);
  document.addEventListener('click', cancelNewChatFocusRestoreOnUserIntent, true);
  document.addEventListener('focusin', cancelNewChatFocusRestoreOnUserIntent, true);
  document.addEventListener('keydown', cancelNewChatFocusRestoreOnUserIntent, true);

  const cancelSendFocusRestoreOnUserIntent = (event) => {
    if (!isRestoringFocusAfterSend) {
      return;
    }

    if (isUnifiedInputOrSendControl(event.target)) {
      return;
    }

    cancelUnifiedInputFocusRestoreAfterSend();
  };

  document.addEventListener('pointerdown', cancelSendFocusRestoreOnUserIntent, true);
  document.addEventListener('mousedown', cancelSendFocusRestoreOnUserIntent, true);
  document.addEventListener('click', cancelSendFocusRestoreOnUserIntent, true);
  document.addEventListener('focusin', cancelSendFocusRestoreOnUserIntent, true);
  document.addEventListener('keydown', cancelSendFocusRestoreOnUserIntent, true);
  window.addEventListener('message', handleProviderStatusMessage);

  // Layout modal outside click
  document.getElementById('layout-modal').addEventListener('click', (e) => {
    if (e.target.id === 'layout-modal') {
      closeLayoutModal();
    }
  });

  // Prompt modal outside click
  document.getElementById('prompt-modal').addEventListener('click', (e) => {
    if (e.target.id === 'prompt-modal') {
      closePromptModal();
    }
  });

  // Prompt Editor Modal
  document.getElementById('close-prompt-editor')?.addEventListener('click', closePromptEditor);
  document.getElementById('cancel-prompt-editor')?.addEventListener('click', closePromptEditor);
  document.getElementById('save-prompt-btn')?.addEventListener('click', savePromptFromEditor);
  document.getElementById('delete-prompt-btn')?.addEventListener('click', deletePromptFromEditor);
  
  // New Prompt button
  document.getElementById('new-prompt-btn')?.addEventListener('click', () => openPromptEditor());

  // Prompt Editor Modal outside click
  document.getElementById('prompt-editor-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'prompt-editor-modal') {
      closePromptEditor();
    }
  });

  // Restore single-panel maximize overlay on Escape when no modal or dropdown menu is open
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }
    if (!maximizedPanelId || isAnyModalOrMenuOpen()) {
      return;
    }
    event.preventDefault();
    restoreMaximizedPanel();
  });
}

function resizeTextarea() {
  const textarea = document.getElementById('unified-input');
  textarea.style.height = 'auto';
  textarea.style.height = Math.min(textarea.scrollHeight, 202) + 'px';
}

// ===== Modal Functions =====
function isRowLayoutWidthAdjustable(layout = currentLayout) {
  const match = /^1x(\d+)$/.exec(layout || '');
  return Boolean(match) && Number(match[1]) > 1;
}

function getRowLayoutColumns(layout = currentLayout) {
  return isRowLayoutWidthAdjustable(layout) ? getRowColumnCountForLayout(layout) : 0;
}

function formatRowColumnSliderValue(count, rowColumns) {
  const pct = getRowColumnWidthForPanelCount(count, rowColumns);
  const displayPct = formatRowColumnWidthPercent(pct);
  return getLocalizedText('layoutWidthValue', '$1 ($2 panels)', [displayPct, String(count)]);
}

// Points the layout-modal slider at the current whole-panel count and
// disables it on layouts the slider does not apply to (2xN, 3xN, 1x1).
function syncLayoutWidthControl() {
  const control = document.getElementById('layout-width-control');
  const slider = document.getElementById('layout-width-slider');
  const valueEl = document.getElementById('layout-width-value');
  const resetBtn = document.getElementById('layout-width-reset');
  if (!control || !slider) return;

  const rowColumns = getRowLayoutColumns();
  const adjustable = rowColumns > 1;
  slider.disabled = !adjustable;
  if (resetBtn) resetBtn.disabled = !adjustable;
  control.classList.toggle('is-disabled', !adjustable);

  // One slider step = one whole visible panel: 1 (100%) up to all panels
  // in the selected 1xN layout (100 / N%). Never stops on a half panel.
  slider.min = '1';
  slider.step = '1';
  slider.max = String(Math.max(1, rowColumns));
  if (!adjustable) {
    slider.value = '1';
    if (valueEl) valueEl.textContent = '—';
    control.title = getLocalizedText('descPanelWidth', 'Choose how many whole AI panels to show per page, from 1 to all (no half panels)');
    return;
  }

  const stored = Number(panelResizeController?.getRowColumnWidth?.());
  const width = Number.isFinite(stored) && stored > 0 ? stored : DEFAULT_ROW_COLUMN_WIDTH;
  const count = Number(panelResizeController?.getRowColumnPanelCount?.())
    || getRowColumnPanelCountForWidth(width, rowColumns);
  slider.value = String(count);
  if (valueEl) valueEl.textContent = formatRowColumnSliderValue(count, rowColumns);
  control.title = getLocalizedText(
    'descPanelWidth',
    'Choose how many whole AI panels to show per page, from 1 to all (no half panels)'
  );
}

function getPanelElementList() {
  return panels
    .map((panel) => document.getElementById(panel.id))
    .filter(Boolean);
}

function getFirstVisiblePanelIndex() {
  const grid = document.getElementById('panel-grid');
  if (!grid) return 0;
  const paddingLeft = parseFloat(getComputedStyle(grid).paddingLeft) || 0;
  const visibleLeft = grid.scrollLeft + paddingLeft;
  const panelEls = getPanelElementList();
  for (let index = 0; index < panelEls.length; index += 1) {
    const el = panelEls[index];
    if (el.offsetLeft + el.offsetWidth > visibleLeft + 1) {
      return index;
    }
  }
  return Math.max(0, panelEls.length - 1);
}

// Keeps the first visible panel anchored after a width change. Because every
// column has the same width and each page fits an exact whole number of panels,
// any panel-start index shows complete panels only (no half panel at either edge).
function alignPanelGridToPanelStart(index) {
  const grid = document.getElementById('panel-grid');
  if (!grid) return;
  const panelEls = getPanelElementList();
  if (!panelEls.length) return;

  const perPage = Math.max(1, Number(panelResizeController?.getRowColumnPanelCount?.()) || 1);
  const maxStart = Math.max(0, panelEls.length - perPage);
  const targetIndex = Math.min(Math.max(0, Math.round(Number(index) || 0)), maxStart);
  const targetEl = panelEls[targetIndex];
  const paddingLeft = parseFloat(getComputedStyle(grid).paddingLeft) || 0;
  const max = Math.max(0, grid.scrollWidth - grid.clientWidth);
  const target = Math.min(max, Math.max(0, targetEl.offsetLeft - paddingLeft));
  grid.scrollLeft = target;
  panelGridTrustedScrollLeft = target;
}

function applyRowColumnWidthFromSlider(width) {
  const grid = document.getElementById('panel-grid');
  const anchorIndex = getFirstVisiblePanelIndex();

  panelResizeController?.setRowColumnWidth?.(width);
  updatePanelGridScrollTail();
  if (!grid) return;

  alignPanelGridToPanelStart(anchorIndex);
  syncPanelGridScrollTrust();
}

function applyRowColumnCountFromSlider(count) {
  const rowColumns = getRowLayoutColumns();
  if (rowColumns <= 1) return;
  const nextCount = Math.min(rowColumns, Math.max(1, Math.round(Number(count) || 1)));
  applyRowColumnWidthFromSlider(getRowColumnWidthForPanelCount(nextCount, rowColumns));
}

function setupLayoutWidthSlider() {
  const slider = document.getElementById('layout-width-slider');
  const valueEl = document.getElementById('layout-width-value');
  const control = document.getElementById('layout-width-control');
  const resetBtn = document.getElementById('layout-width-reset');
  if (!slider) return;

  const endSlide = () => {
    document.body.classList.remove('panel-resizing');
    if (!document.body.classList.contains('panel-width-sliding')) return;
    document.body.classList.remove('panel-width-sliding');
    markPanelGridUserScrollIntent(600);
    syncPanelGridScrollTrust();
    requestAnimationFrame(() => panels.forEach(updatePanelFit));
  };
  window.addEventListener('pointerup', endSlide, true);
  window.addEventListener('pointercancel', endSlide, true);

  slider.addEventListener('pointerdown', () => {
    if (!isRowLayoutWidthAdjustable()) return;
    // Pause fit-scale feedback while dragging so iframe pages resize once,
    // not in repeated zoom cycles as the slider moves.
    document.body.classList.add('panel-width-sliding');
    markPanelGridUserScrollIntent(1500);
  });

  slider.addEventListener('input', () => {
    if (!isRowLayoutWidthAdjustable()) return;
    const rowColumns = getRowLayoutColumns();
    const count = Math.min(rowColumns, Math.max(1, Math.round(Number(slider.value) || 1)));
    if (valueEl) valueEl.textContent = formatRowColumnSliderValue(count, rowColumns);
    markPanelGridUserScrollIntent(1000);
    applyRowColumnCountFromSlider(count);
  });

  // Double-click or reset restores the default 50% (two panels per page).
  const resetRowColumnWidth = () => {
    if (!isRowLayoutWidthAdjustable()) return;
    const rowColumns = getRowLayoutColumns();
    const defaultCount = Math.min(rowColumns, 2);
    endSlide();
    applyRowColumnCountFromSlider(defaultCount);
    panels.forEach(updatePanelFit);
    syncLayoutWidthControl();
  };
  slider.addEventListener('dblclick', resetRowColumnWidth);
  resetBtn?.addEventListener('click', resetRowColumnWidth);
  slider.addEventListener('blur', endSlide);

  if (control) control.classList.toggle('is-disabled', !isRowLayoutWidthAdjustable());
  if (resetBtn) resetBtn.disabled = !isRowLayoutWidthAdjustable();
}

function openLayoutModal() {
  const modal = document.getElementById('layout-modal');
  modal.style.display = 'flex';
  syncLayoutWidthControl();

  // Mark current layout as active
  document.querySelectorAll('.layout-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.layout === currentLayout);
  });
}

function closeLayoutModal() {
  document.getElementById('layout-modal').style.display = 'none';
}

function openPromptModal() {
  const modal = document.getElementById('prompt-modal');
  modal.style.display = 'flex';
  loadPromptLibrary();
}

function closePromptModal() {
  document.getElementById('prompt-modal').style.display = 'none';
  document.getElementById('prompt-search').value = '';
  // Reset filters to show all prompts on next open
  currentPromptFilter = 'all';
  currentCategoryFilter = '';
}

// ===== Provider Switcher =====
const OPTIONS_PAGE_PATH = 'options/options.html';
const CUSTOM_PROVIDER_SETTINGS_HASH = '#custom-provider-card';

function isOptionsPageUrl(candidateUrl, optionsBaseUrl) {
  return (
    typeof candidateUrl === 'string' &&
    (candidateUrl === optionsBaseUrl ||
      candidateUrl.startsWith(`${optionsBaseUrl}#`) ||
      candidateUrl.startsWith(`${optionsBaseUrl}?`))
  );
}

export async function openCustomProviderSettings() {
  const optionsBaseUrl = typeof chrome?.runtime?.getURL === 'function'
    ? chrome.runtime.getURL(OPTIONS_PAGE_PATH)
    : OPTIONS_PAGE_PATH;
  const targetUrl = `${optionsBaseUrl}${CUSTOM_PROVIDER_SETTINGS_HASH}`;

  if (typeof chrome?.tabs?.update === 'function') {
    let existingTab = null;

    if (typeof chrome?.runtime?.getContexts === 'function') {
      try {
        const contexts = await chrome.runtime.getContexts({ contextTypes: ['TAB'] });
        const match = Array.isArray(contexts)
          ? contexts.find(
              (ctx) =>
                ctx &&
                ctx.frameId === 0 &&
                typeof ctx.tabId === 'number' &&
                ctx.tabId >= 0 &&
                isOptionsPageUrl(ctx.documentUrl, optionsBaseUrl)
            )
          : null;
        if (match) {
          existingTab = {
            id: match.tabId,
            windowId: typeof match.windowId === 'number' && match.windowId >= 0 ? match.windowId : null
          };
        }
      } catch {
        existingTab = null;
      }
    }

    if (!existingTab && typeof chrome?.tabs?.query === 'function') {
      try {
        const queriedByUrl = await chrome.tabs.query({ url: `${optionsBaseUrl}*` });
        const matchedTab = Array.isArray(queriedByUrl)
          ? queriedByUrl.find(
              (tab) =>
                tab &&
                tab.id != null &&
                (typeof tab.url !== 'string' || isOptionsPageUrl(tab.url, optionsBaseUrl))
            )
          : null;
        if (matchedTab) {
          existingTab = { id: matchedTab.id, windowId: matchedTab.windowId ?? null };
        }
      } catch {
        existingTab = null;
      }
    }

    if (existingTab) {
      try {
        await chrome.tabs.update(existingTab.id, {
          url: targetUrl,
          active: true
        });
        if (existingTab.windowId != null && typeof chrome?.windows?.update === 'function') {
          try {
            await chrome.windows.update(existingTab.windowId, { focused: true });
          } catch {
            // Focusing the browser window is best-effort
          }
        }
        return;
      } catch {
        // Fall back to tabs.create or openOptionsPage below
      }
    }
  }

  if (typeof chrome?.tabs?.create === 'function') {
    const createdTab = await chrome.tabs.create({ url: targetUrl });
    if (createdTab?.windowId != null) {
      await chrome.windows?.update?.(createdTab.windowId, { focused: true }).catch(() => {});
    }
    return;
  }

  if (typeof chrome?.runtime?.openOptionsPage === 'function') {
    await chrome.runtime.openOptionsPage();
  }
}

function appendCustomAiMenuFooter(menu, onDismiss) {
  const divider = document.createElement('div');
  divider.className = 'menu-custom-ai-divider';
  divider.setAttribute('role', 'separator');

  const actionBtn = document.createElement('button');
  actionBtn.type = 'button';
  actionBtn.className = 'menu-custom-ai-action';
  actionBtn.setAttribute('role', 'menuitem');
  actionBtn.setAttribute('tabindex', '-1');

  const iconTemplate = document.createElement('template');
  iconTemplate.innerHTML = '<span class="material-symbols-outlined menu-custom-ai-icon" aria-hidden="true">add</span>';
  const iconEl = iconTemplate.content.firstElementChild;

  const textWrap = document.createElement('span');
  textWrap.className = 'menu-custom-ai-text';

  const labelSpan = document.createElement('span');
  labelSpan.className = 'menu-custom-ai-label';
  labelSpan.textContent = getLocalizedText(
    'menuAddCustomProvider',
    'Add custom AI / More providers…'
  );

  const hintSpan = document.createElement('span');
  hintSpan.className = 'menu-custom-ai-hint';
  hintSpan.textContent = getLocalizedText(
    'menuAddCustomProviderHint',
    'Perplexity, Poe, Ollama, API…'
  );

  textWrap.append(labelSpan, hintSpan);
  actionBtn.append(iconEl, textWrap);
  actionBtn.addEventListener('click', () => {
    onDismiss();
    void openCustomProviderSettings();
  });

  menu.append(divider, actionBtn);
}

function clampMenuHorizontalPosition(menu, anchorLeft) {
  if (typeof window === 'undefined' || !(window.innerWidth > 0)) {
    return;
  }
  const menuRect = menu.getBoundingClientRect();
  if (!(menuRect.width > 0)) {
    return;
  }
  if (anchorLeft + menuRect.width > window.innerWidth - 8) {
    const clampedLeft = Math.max(8, window.innerWidth - menuRect.width - 8);
    menu.style.left = `${clampedLeft}px`;
  }
}

function dismissExistingDropdownMenus(selector) {
  document.querySelectorAll(selector).forEach((existing) => {
    if (typeof existing._dismissMenu === 'function') {
      existing._dismissMenu({ restoreFocus: false });
    } else {
      existing.remove();
    }
  });
}

function bindDropdownMenuKeyboardNavigation(menu, triggerBtn, dismissMenu) {
  menu.setAttribute('role', 'menu');
  if (triggerBtn) {
    triggerBtn.setAttribute('aria-haspopup', 'menu');
    triggerBtn.setAttribute('aria-expanded', 'true');
  }

  const getEnabledMenuItems = () =>
    Array.from(menu.querySelectorAll('[role="menuitem"]')).filter(
      (el) => !el.disabled && el.getAttribute('aria-disabled') !== 'true'
    );

  const focusMenuItem = (target) => {
    if (!target) return;
    target.focus?.({ preventScroll: true });
    target.scrollIntoView?.({ block: 'nearest' });
  };

  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      dismissMenu({ restoreFocus: true });
      return;
    }

    if (event.key === 'Tab') {
      dismissMenu({ restoreFocus: false });
      return;
    }

    const items = getEnabledMenuItems();
    if (items.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const currentIdx = items.indexOf(document.activeElement);
      const nextIdx = currentIdx < 0 ? 0 : (currentIdx + 1) % items.length;
      focusMenuItem(items[nextIdx]);
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      const currentIdx = items.indexOf(document.activeElement);
      const prevIdx = currentIdx <= 0 ? items.length - 1 : currentIdx - 1;
      focusMenuItem(items[prevIdx]);
      return;
    }

    if (event.key === 'Home') {
      event.preventDefault();
      focusMenuItem(items[0]);
      return;
    }

    if (event.key === 'End') {
      event.preventDefault();
      focusMenuItem(items[items.length - 1]);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      const activeItem = document.activeElement?.closest?.('[role="menuitem"]');
      if (activeItem && menu.contains(activeItem) && items.includes(activeItem)) {
        event.preventDefault();
        event.stopPropagation();
        activeItem.click();
      }
    }
  });

  const initialItems = getEnabledMenuItems();
  focusMenuItem(initialItems[0]);
}

async function showProviderSwitcher(panelId) {
  const enabledProviders = await getEnabledProviders();
  const panel = panels.find(p => p.id === panelId);
  if (!panel) return;
  const palette = getDropdownThemePalette();

  dismissExistingDropdownMenus('.provider-switcher-menu, .add-panel-menu');

  const panelEl = document.getElementById(panelId);
  const triggerBtn = panelEl?.querySelector('.switch-provider-btn') || null;
  if (!triggerBtn) return;

  // Create a simple dropdown menu
  const menu = document.createElement('div');
  menu.className = 'provider-switcher-menu';
  menu.style.cssText = `
    position: fixed;
    background: ${palette.menuBackground};
    border: 1px solid ${palette.menuBorder};
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1000;
    min-width: 160px;
    padding: 8px 0;
  `;

  enabledProviders.forEach(provider => {
    const isSelected = provider.id === panel.providerId;
    const item = document.createElement('div');
    item.className = 'provider-switcher-item';
    item.setAttribute('role', 'menuitem');
    item.setAttribute('tabindex', '-1');
    item.dataset.providerId = provider.id;
    item.style.cssText = `
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      cursor: pointer;
      font-size: 14px;
      color: ${isSelected ? palette.selectedText : palette.menuText};
      ${isSelected ? `background: ${palette.selectedBackground};` : ''}
    `;

    const icon = createProviderIconImage(provider);
    icon.style.cssText = 'width: 20px; height: 20px;';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = provider.name;

    item.append(icon, nameSpan);
    appendMenuOriginBadgeIfCustom(item, nameSpan, provider.id);
    menu.appendChild(item);
  });

  let closeMenu = null;
  let closeMenuTimer = null;
  let dismissed = false;
  const dismissMenu = ({ restoreFocus = false } = {}) => {
    if (dismissed) return;
    dismissed = true;
    if (closeMenuTimer !== null) {
      clearTimeout(closeMenuTimer);
      closeMenuTimer = null;
    }
    if (closeMenu) {
      document.removeEventListener('click', closeMenu);
    }
    triggerBtn.setAttribute('aria-expanded', 'false');
    menu.remove();
    syncAllNativePanelBounds(true);
    if (restoreFocus && triggerBtn.isConnected) {
      triggerBtn.focus?.({ preventScroll: true });
    }
  };
  menu._dismissMenu = dismissMenu;

  appendCustomAiMenuFooter(menu, dismissMenu);

  // Position menu near the panel
  const rect = triggerBtn.getBoundingClientRect();
  menu.style.top = rect.bottom + 4 + 'px';
  menu.style.left = rect.left + 'px';

  // Handle item clicks and hover/focus states before initial focus
  menu.querySelectorAll('.provider-switcher-item').forEach(item => {
    const applyItemActiveStyle = () => {
      if (item.dataset.providerId === panel.providerId) {
        item.style.background = palette.selectedBackground;
        item.style.color = palette.selectedText;
        return;
      }
      item.style.background = palette.itemHoverBackground;
      item.style.color = palette.menuText;
    };
    const resetItemStyle = () => {
      if (item.dataset.providerId === panel.providerId) {
        item.style.background = palette.selectedBackground;
        item.style.color = palette.selectedText;
      } else {
        item.style.background = '';
        item.style.color = palette.menuText;
      }
    };

    item.addEventListener('click', () => {
      switchPanelProvider(panelId, item.dataset.providerId);
      dismissMenu({ restoreFocus: false });
    });
    item.addEventListener('mouseenter', applyItemActiveStyle);
    item.addEventListener('focus', applyItemActiveStyle);
    item.addEventListener('mouseleave', () => {
      if (document.activeElement !== item) {
        resetItemStyle();
      }
    });
    item.addEventListener('blur', resetItemStyle);
  });

  document.body.appendChild(menu);
  clampMenuHorizontalPosition(menu, rect.left);
  bindDropdownMenuKeyboardNavigation(menu, triggerBtn, dismissMenu);
  syncAllNativePanelBounds(true);

  // Close on outside click
  closeMenu = (e) => {
    if (!menu.contains(e.target)) {
      dismissMenu({ restoreFocus: false });
    }
  };
  closeMenuTimer = setTimeout(() => {
    closeMenuTimer = null;
    document.addEventListener('click', closeMenu);
  }, 0);
}

async function showAddPanelMenu() {
  if (panels.length >= MAX_PANELS) {
    showToast(getLocalizedText('msgMaxPanelsReached', 'Maximum number of panels reached ($1)', [String(MAX_PANELS)]));
    return;
  }

  const enabledProviders = await getEnabledProviders();
  const usedProviders = panels.map(p => p.providerId);
  const availableProviders = enabledProviders.filter(p => !usedProviders.includes(p.id));

  dismissExistingDropdownMenus('.add-panel-menu, .provider-switcher-menu, .panel-error-menu');

  const btn = document.getElementById('add-panel-btn');
  const rect = btn.getBoundingClientRect();
  const palette = getDropdownThemePalette();

  const menu = document.createElement('div');
  menu.className = 'add-panel-menu';
  menu.style.cssText = `
    position: fixed;
    top: ${rect.bottom + 4}px;
    left: ${rect.left}px;
    background: ${palette.menuBackground};
    border: 1px solid ${palette.menuBorder};
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 1000;
    min-width: 160px;
    padding: 8px 0;
  `;

  if (availableProviders.length === 0) {
    const emptyStatus = document.createElement('div');
    emptyStatus.className = 'menu-all-providers-open';
    emptyStatus.setAttribute('aria-disabled', 'true');
    emptyStatus.textContent = getLocalizedText(
      'menuAllEnabledProvidersOpen',
      'All enabled AIs are already open'
    );
    menu.appendChild(emptyStatus);
  } else {
    availableProviders.forEach(provider => {
      const item = document.createElement('div');
      item.className = 'add-panel-item';
      item.setAttribute('role', 'menuitem');
      item.setAttribute('tabindex', '-1');
      item.dataset.providerId = provider.id;
      item.style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
        cursor: pointer;
        font-size: 14px;
        color: ${palette.menuText};
      `;

      const icon = createProviderIconImage(provider);
      icon.style.cssText = 'width: 20px; height: 20px;';
      const nameSpan = document.createElement('span');
      nameSpan.textContent = provider.name;

      item.append(icon, nameSpan);
      appendMenuOriginBadgeIfCustom(item, nameSpan, provider.id);
      menu.appendChild(item);
    });
  }

  let closeMenu = null;
  let closeMenuTimer = null;
  let dismissed = false;
  const dismissMenu = ({ restoreFocus = false } = {}) => {
    if (dismissed) return;
    dismissed = true;
    if (closeMenuTimer !== null) {
      clearTimeout(closeMenuTimer);
      closeMenuTimer = null;
    }
    if (closeMenu) {
      document.removeEventListener('click', closeMenu);
    }
    btn.setAttribute('aria-expanded', 'false');
    menu.remove();
    syncAllNativePanelBounds(true);
    if (restoreFocus && btn.isConnected) {
      btn.focus?.({ preventScroll: true });
    }
  };
  menu._dismissMenu = dismissMenu;

  appendCustomAiMenuFooter(menu, dismissMenu);

  menu.querySelectorAll('.add-panel-item').forEach(item => {
    const applyItemActiveStyle = () => {
      item.style.background = palette.itemHoverBackground;
      item.style.color = palette.menuText;
    };
    const resetItemStyle = () => {
      item.style.background = '';
      item.style.color = palette.menuText;
    };

    item.addEventListener('click', () => {
      addPanel(item.dataset.providerId);
      dismissMenu({ restoreFocus: false });
    });
    item.addEventListener('mouseenter', applyItemActiveStyle);
    item.addEventListener('focus', applyItemActiveStyle);
    item.addEventListener('mouseleave', () => {
      if (document.activeElement !== item) {
        resetItemStyle();
      }
    });
    item.addEventListener('blur', resetItemStyle);
  });

  document.body.appendChild(menu);
  clampMenuHorizontalPosition(menu, rect.left);
  bindDropdownMenuKeyboardNavigation(menu, btn, dismissMenu);
  syncAllNativePanelBounds(true);

  closeMenu = (e) => {
    if (!menu.contains(e.target)) {
      dismissMenu({ restoreFocus: false });
    }
  };
  closeMenuTimer = setTimeout(() => {
    closeMenuTimer = null;
    document.addEventListener('click', closeMenu);
  }, 0);
}

// ===== Utility Functions =====
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'ikunchat-toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    font-size: 14px;
    z-index: 10000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ===== Prompt Editor Functions =====

// 打开提示词编辑器（新增或编辑）
function openPromptEditor(promptId = null) {
  currentEditingPromptId = promptId;
  const modal = document.getElementById('prompt-editor-modal');
  const title = document.getElementById('prompt-editor-title');
  const deleteBtn = document.getElementById('delete-prompt-btn');

  if (promptId) {
    // 编辑模式
    title.textContent = getLocalizedText('promptEditorEditTitle', 'Edit Prompt');
    deleteBtn.style.display = 'block';
    // 加载现有提示词数据
    loadPromptForEditing(promptId);
  } else {
    // 新增模式
    title.textContent = getLocalizedText('btnNewPromptTitle', 'New Prompt');
    deleteBtn.style.display = 'none';
    clearPromptEditor();
  }

  modal.style.display = 'flex';
}

// 加载提示词数据到编辑器
async function loadPromptForEditing(promptId) {
  try {
    const prompt = await getPrompt(promptId);
    if (prompt) {
      document.getElementById('prompt-title-input').value = prompt.title || '';
      document.getElementById('prompt-content-input').value = prompt.content || '';
      document.getElementById('prompt-category-input').value = prompt.category || '';
      document.getElementById('prompt-tags-input').value = prompt.tags ? prompt.tags.join(', ') : '';
    }
  } catch (error) {
    console.error('Error loading prompt for editing:', error);
    showToast(getLocalizedText('msgPromptLoadFailed', 'Failed to load prompt'));
  }
}

// 清空编辑器
function clearPromptEditor() {
  document.getElementById('prompt-title-input').value = '';
  document.getElementById('prompt-content-input').value = '';
  document.getElementById('prompt-category-input').value = '';
  document.getElementById('prompt-tags-input').value = '';
}

// 关闭编辑器
function closePromptEditor() {
  document.getElementById('prompt-editor-modal').style.display = 'none';
  currentEditingPromptId = null;
}

// 保存提示词
async function savePromptFromEditor() {
  const title = document.getElementById('prompt-title-input').value.trim();
  const content = document.getElementById('prompt-content-input').value.trim();
  const category = document.getElementById('prompt-category-input').value.trim();
  const tagsStr = document.getElementById('prompt-tags-input').value.trim();

  if (!title || !content) {
    alert(getLocalizedText('msgPromptRequired', 'Title and content are required'));
    return;
  }

  const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [];

  const promptData = { title, content, category, tags };

  try {
    if (currentEditingPromptId) {
      await updatePrompt(currentEditingPromptId, promptData);
      showToast(getLocalizedText('msgPromptUpdated', 'Prompt updated successfully'));
    } else {
      await savePrompt(promptData);
      showToast(getLocalizedText('msgPromptSaved', 'Prompt saved successfully'));
    }

    closePromptEditor();
    await renderPromptList();
  } catch (error) {
    console.error('Error saving prompt:', error);
    showToast(getLocalizedText('msgPromptSaveFailed', 'Failed to save prompt'));
  }
}

// 删除提示词
async function deletePromptFromEditor() {
  if (!currentEditingPromptId) return;

  if (confirm(getLocalizedText('confirmDeletePrompt', 'Are you sure you want to delete this prompt?'))) {
    try {
      await deletePrompt(currentEditingPromptId);
      showToast(getLocalizedText('msgPromptDeleted', 'Prompt deleted'));
      closePromptEditor();
      await renderPromptList();
    } catch (error) {
      console.error('Error deleting prompt:', error);
      showToast(getLocalizedText('msgPromptDeleteFailed', 'Failed to delete prompt'));
    }
  }
}

// Initialize on load
init();
