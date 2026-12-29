export function initInteractions(ui) {
  // Close popovers on outside click
  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('desktop-search-wrap');
    if (wrap && !wrap.contains(e.target)) {
      ui.closePopovers();
    }
  });

  // Escape closes any open modal or popover
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ui.closePopovers();
      ui.closeAllModals();
    }
  });
}
