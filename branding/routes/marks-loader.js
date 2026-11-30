// Reusable inline SVG mark registry + automatic DOM section offset reporter for render_and_slice.py
// Populate window.BRAND_MARKS = { routeASymbol: `<svg ...>...</svg>`, ... } before or inside this file.
window.BRAND_MARKS = window.BRAND_MARKS || {};

customElements.define('b-mark', class extends HTMLElement {
  connectedCallback() {
    const key = this.getAttribute('k');
    this.innerHTML = window.BRAND_MARKS[key] || '';
  }
});

// Expose full page height (data-h) and exact <section> [top, height] pairs (data-secs) for headless Chrome slicing
window.addEventListener('load', () => {
  setTimeout(() => {
    document.body.setAttribute('data-h', Math.ceil(document.documentElement.scrollHeight));
    const secs = [...document.querySelectorAll('section')].map(el => [Math.round(el.offsetTop), Math.round(el.offsetHeight)]);
    document.body.setAttribute('data-secs', JSON.stringify(secs));
  }, 300);
});
