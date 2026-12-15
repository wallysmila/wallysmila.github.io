// Keep scrolling, zooming, link activation and text selection outside images intact.
(() => {
  function preventImageAction(event) {
    if (event.target instanceof Element && event.target.closest('img, .image-shield, .cover, .brand')) {
      event.preventDefault();
    }
  }
  for (const type of ['contextmenu', 'dragstart', 'selectstart']) {
    window.addEventListener(type, preventImageAction, { capture: true, passive: false });
  }
})();
