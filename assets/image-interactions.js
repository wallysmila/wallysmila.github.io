// Protect image interactions without disabling scrolling, links or text outside media.
(() => {
  const selector = 'img, .image-shield, .cover, .visual:has(img)';
  function preventImageAction(event) {
    if (event.target instanceof Element && event.target.closest(selector)) event.preventDefault();
  }
  function protect(root) {
    if (root instanceof HTMLImageElement) root.draggable = false;
    root.querySelectorAll?.('img').forEach(img => { img.draggable = false; });
  }
  protect(document);
  new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(protect)))
    .observe(document.body, { childList: true, subtree: true });
  for (const type of ['contextmenu', 'dragstart', 'selectstart']) {
    window.addEventListener(type, preventImageAction, { capture: true, passive: false });
  }
})();
