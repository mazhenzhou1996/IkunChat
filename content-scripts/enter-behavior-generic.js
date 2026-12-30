// Generic Enter/Shift+Enter behavior swap for newly added optional providers.
// Site-specific composer behavior otherwise stays untouched.
function handleEnterSwap() {
}

if (typeof applyEnterSwapSetting === 'function') {
  applyEnterSwapSetting();
}
