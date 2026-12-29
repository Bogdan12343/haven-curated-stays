import { createHavenUI } from './ui.js';
import { initInteractions } from './interactions.js';

document.addEventListener('DOMContentLoaded', () => {
  const ui = createHavenUI();
  ui.init();
  initInteractions(ui);
});
