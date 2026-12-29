// Perplexity Enter/Shift+Enter behavior swap.
// Supports customizable key combinations via settings.

function createEnterEvent(modifiers = {}) {
  return new KeyboardEvent("keydown", {
    key: "Enter",
    code: "Enter",
    keyCode: 13,
    which: 13,
    bubbles: true,
    cancelable: true,
    shiftKey: modifiers.shift || false,
    ctrlKey: modifiers.ctrl || false,
    metaKey: modifiers.meta || false,
    altKey: modifiers.alt || false
  });
}

const PERPLEXITY_SEND_BUTTON_SELECTORS = [
  { type: 'css', value: 'button[type="submit"]' },
  { type: 'css', value: 'button[aria-label*="Submit" i]' },
  { type: 'css', value: 'button[aria-label*="Send" i]' },
  { type: 'function', matcher: () => Array.from(document.querySelectorAll('button')).find(btn => {
    const aria = btn.getAttribute('aria-label') || '';
    return /submit|send/i.test(aria);
  }) }
];

function findPerplexitySendButton() {
  if (window.ButtonFinderUtils?.findButton) {
    return window.ButtonFinderUtils.findButton(PERPLEXITY_SEND_BUTTON_SELECTORS);
  }
  return Array.from(document.querySelectorAll('button[type="submit"], button[aria-label*="Submit" i], button[aria-label*="Send" i]'))
    .find(btn => !btn.disabled && btn.getAttribute('aria-disabled') !== 'true') || null;
}

function insertPerplexityTextareaNewline(textarea) {
  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const value = textarea.value;
  textarea.value = value.substring(0, start) + '\n' + value.substring(end);
  textarea.selectionStart = textarea.selectionEnd = start + 1;
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}

function handleEnterSwap(event) {
  if (!event.isTrusted || event.code !== "Enter" || event.isComposing) {
    return;
  }

  if (!enterKeyConfig || !enterKeyConfig.enabled) {
    return;
  }

  const activeElement = document.activeElement;
  const isTextarea = activeElement && activeElement.tagName === "TEXTAREA";
  const isComposer = activeElement && (
    (activeElement.tagName === "DIV" &&
      activeElement.contentEditable === "true" &&
      (activeElement.id === "ask-input" ||
       activeElement.classList.contains("ProseMirror") ||
       activeElement.getAttribute("role") === "textbox")) ||
    isTextarea
  );

  if (!isComposer) {
    return;
  }

  if (matchesModifiers(event, enterKeyConfig.newlineModifiers)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    if (isTextarea) {
      insertPerplexityTextareaNewline(activeElement);
    } else {
      activeElement.dispatchEvent(createEnterEvent({ shift: true }));
    }
    return;
  }

  if (matchesModifiers(event, enterKeyConfig.sendModifiers)) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const sendButton = findPerplexitySendButton();
    if (sendButton && !sendButton.disabled && sendButton.getAttribute('aria-disabled') !== 'true') {
      sendButton.click();
    } else {
      activeElement.dispatchEvent(createEnterEvent());
    }
    return;
  }

  event.preventDefault();
  event.stopImmediatePropagation();
}

applyEnterSwapSetting();
