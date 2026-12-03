import { initNav } from './components/nav.js';
import { initCarousel } from './components/carousel.js';
import { initQuoteForms } from './components/quote-form.js';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initCarousel();
  initQuoteForms();
});
