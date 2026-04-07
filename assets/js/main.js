/**
 * main.js — initialization & page-specific logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // Init locale
  if (window.AppContent) {
    document.documentElement.lang = window.AppContent.locale;
    window.AppContent.applyLocale();
  }

  // Init UI behaviors
  if (window.UI) {
    window.UI.initAll();
  }

  // Page-specific init
  const page = document.body.dataset.page;
  if (page === 'home') initHomePage();
  if (page === 'excursions') initExcursionsPage();
  if (page === 'tour') initTourPage();
});

// ─── Home page ────────────────────────────────────────────────────────────────
function initHomePage() {
  // Nothing extra needed — content is static with data-uk/data-en attributes
}

// ─── Excursions page ──────────────────────────────────────────────────────────
function initExcursionsPage() {
  const grid = document.getElementById('tours-grid');
  if (!grid || !window.AppContent) return;

  const data = window.AppContent.getData();
  const tours = data.featuredTours;
  const lang = window.AppContent.locale;

  function renderTours(filtered) {
    grid.innerHTML = filtered.map(t => buildTourCard(t, lang)).join('');
    if (window.UI) window.UI.initScrollReveal();
    document.getElementById('results-count').textContent = filtered.length;
  }

  function buildTourCardEl(t, l) { return buildTourCard(t, l); }

  renderTours(tours);

  document.addEventListener('localechange', ({ detail }) => {
    const l = detail.lang;
    const activeFilter = document.querySelector('.filter-chip.is-active')?.dataset.value || 'all';
    const filtered = activeFilter === 'all' ? tours : tours.filter(t => t.id.includes(activeFilter) || t.category[l]?.toLowerCase().includes(activeFilter));
    grid.innerHTML = filtered.map(t => buildTourCard(t, l)).join('');
    if (window.UI) window.UI.initScrollReveal();
  });

  document.addEventListener('filterchange', ({ detail }) => {
    const l = window.AppContent.locale;
    let filtered = tours;
    if (detail.value !== 'all') {
      filtered = tours.filter(t => {
        const cat = (t.category[l] || t.category.uk || '').toLowerCase();
        const fmt = (t.format[l] || t.format.uk || '').toLowerCase();
        if (detail.value === 'city') return cat.includes('міськ') || cat.includes('city');
        if (detail.value === 'day-trip') return cat.includes('однод') || cat.includes('one-day');
        if (detail.value === 'gastro') return cat.includes('гастро') || cat.includes('gastro');
        return true;
      });
    }
    grid.innerHTML = filtered.map(t => buildTourCard(t, l)).join('');
    document.getElementById('results-count').textContent = filtered.length;
    if (window.UI) window.UI.initScrollReveal();
  });
}

// ─── Tour page ────────────────────────────────────────────────────────────────
function initTourPage() {
  // Locale updates handled via data-uk/data-en in HTML
  // Sticky CTA visibility
  const sticky = document.querySelector('.mobile-sticky-cta');
  const bookingCard = document.querySelector('.tour-booking-card');

  if (sticky && bookingCard) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        sticky.style.transform = entry.isIntersecting ? 'translateY(100%)' : 'translateY(0)';
      },
      { threshold: 0.5 }
    );
    observer.observe(bookingCard);
  }
}

// ─── Shared: build tour card HTML ─────────────────────────────────────────────
function buildTourCard(t, lang) {
  const title = t.title[lang] || t.title.uk;
  const category = t.category[lang] || t.category.uk;
  const duration = t.duration[lang] || t.duration.uk;
  const format = t.format[lang] || t.format.uk;
  const language = t.language[lang] || t.language.uk;
  const excerpt = t.excerpt[lang] || t.excerpt.uk;
  const badges = (t.badges[lang] || t.badges.uk || []);
  const from = lang === 'uk' ? 'від' : 'from';
  const currency = t.currency || 'грн';
  const href = t.href || 'tour.html';

  return `
  <article class="tour-card reveal">
    <a href="${href}" class="tour-card-img" tabindex="-1" aria-hidden="true">
      <img src="${t.image}" alt="${title}" loading="lazy" width="800" height="600">
      <div class="tour-card-badges">
        ${badges.slice(0,2).map((b,i) => `<span class="badge${i===1?' badge-warm':''}">${b}</span>`).join('')}
      </div>
    </a>
    <div class="tour-card-body">
      <div class="tour-card-category">${category}</div>
      <h3 class="tour-card-title">
        <a href="${href}">${title}</a>
      </h3>
      <div class="tour-card-meta">
        <span class="tour-meta-item">
          <svg width="14" height="14"><use href="assets/icons/sprite.svg#icon-clock"/></svg>
          ${duration}
        </span>
        <span class="tour-meta-item">
          <svg width="14" height="14"><use href="assets/icons/sprite.svg#icon-bus"/></svg>
          ${format}
        </span>
        <span class="tour-meta-item">
          <svg width="14" height="14"><use href="assets/icons/sprite.svg#icon-globe"/></svg>
          ${language}
        </span>
      </div>
      <p class="tour-card-excerpt">${excerpt}</p>
      <div class="tour-card-footer">
        <div class="tour-price">
          <span class="tour-price-label">${from}</span>
          <span class="tour-price-value">${t.priceFrom.toLocaleString()}<span class="tour-price-currency"> ${currency}</span></span>
        </div>
        <a href="${href}" class="btn btn-primary btn-sm">${lang === 'uk' ? 'Детальніше' : 'View tour'}</a>
      </div>
    </div>
  </article>`;
}

// Expose for use in pages
window.buildTourCard = buildTourCard;
