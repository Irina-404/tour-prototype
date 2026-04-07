/**
 * ui.js — interactive behaviors
 * Accordion, mobile menu, sticky header, scroll reveal, gallery
 */

// ─── Sticky Header ────────────────────────────────────────────────────────────
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const heroEl = document.querySelector('.hero, .page-hero, .tour-hero');
  if (!heroEl) {
    header.classList.add('is-solid');
    return;
  }

  header.classList.add('is-transparent');

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        header.classList.add('is-transparent');
        header.classList.remove('is-solid');
      } else {
        header.classList.remove('is-transparent');
        header.classList.add('is-solid');
      }
    },
    { threshold: 0.15 }
  );

  observer.observe(heroEl);
}

// ─── Mobile Menu ──────────────────────────────────────────────────────────────
function initMobileMenu() {
  const burger = document.querySelector('.burger-btn');
  const menu = document.querySelector('.mobile-menu');
  const overlay = document.querySelector('.mobile-menu-overlay');
  if (!burger || !menu) return;

  const toggle = (open) => {
    menu.classList.toggle('is-open', open);
    burger.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    burger.setAttribute('aria-expanded', open);
  };

  burger.addEventListener('click', () => toggle(!menu.classList.contains('is-open')));
  if (overlay) overlay.addEventListener('click', () => toggle(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) toggle(false);
  });
}

// ─── Accordion ────────────────────────────────────────────────────────────────
function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const body = item.querySelector('.accordion-body');
      const isOpen = item.classList.contains('is-open');

      // Close all in same group
      const group = item.closest('[data-accordion-group]');
      if (group) {
        group.querySelectorAll('.accordion-item.is-open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('is-open');
            const b = openItem.querySelector('.accordion-body');
            if (b) b.style.maxHeight = '0';
          }
        });
      }

      item.classList.toggle('is-open', !isOpen);
      if (body) {
        body.style.maxHeight = isOpen ? '0' : body.scrollHeight + 'px';
      }
    });
  });
}

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
function initScrollReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, entry.target.dataset.delay || 0);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = (i % 4) * 80;
    observer.observe(el);
  });
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
function initGallery() {
  const main = document.querySelector('.tour-gallery-main img');
  const thumbs = document.querySelectorAll('.tour-gallery-thumb');
  if (!main || !thumbs.length) return;

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const src = thumb.querySelector('img')?.src;
      if (src) {
        main.src = src;
        thumbs.forEach(t => t.classList.remove('is-active'));
        thumb.classList.add('is-active');
      }
    });
  });

  if (thumbs[0]) thumbs[0].classList.add('is-active');
}

// ─── Filter chips ─────────────────────────────────────────────────────────────
function initFilterChips() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    group.querySelectorAll('.filter-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
        // Dispatch event for page to handle filtering
        document.dispatchEvent(new CustomEvent('filterchange', {
          detail: { group: group.dataset.filterGroup, value: chip.dataset.value }
        }));
      });
    });
  });
}

// ─── Date chips ───────────────────────────────────────────────────────────────
function initDateChips() {
  document.querySelectorAll('.date-chips').forEach(group => {
    group.querySelectorAll('.date-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.date-chip').forEach(c => c.classList.remove('is-active'));
        chip.classList.add('is-active');
      });
    });
  });
}

// ─── Language switcher ───────────────────────────────────────────────────────
function initLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang && window.AppContent) {
        window.AppContent.setLocale(lang);
      }
    });
  });
}

// ─── Smooth scroll for anchor links ──────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ─── Export ───────────────────────────────────────────────────────────────────
window.UI = {
  initStickyHeader,
  initMobileMenu,
  initAccordions,
  initScrollReveal,
  initGallery,
  initFilterChips,
  initDateChips,
  initLangSwitcher,
  initSmoothScroll,
  initAll() {
    this.initStickyHeader();
    this.initMobileMenu();
    this.initAccordions();
    this.initScrollReveal();
    this.initGallery();
    this.initFilterChips();
    this.initDateChips();
    this.initLangSwitcher();
    this.initSmoothScroll();
  }
};
