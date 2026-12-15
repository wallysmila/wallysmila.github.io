// Keep normal clicks, keyboard activation, zoom and touch scrolling intact.
(() => {
  function preventImageAction(event) {
    if (event.target instanceof HTMLImageElement) event.preventDefault();
  }
  for (const type of ['contextmenu', 'dragstart', 'selectstart']) {
    document.addEventListener(type, preventImageAction, true);
  }
})();
