/**
 * content.js — bilingual content system
 * Works via file:// without fetch (inline fallback data)
 */

const CONTENT = {
  "site": {
    "name": { "uk": "Відкрий Вінниччину", "en": "Discover Vinnychchyna" },
    "tagline": {
      "uk": "Екскурсії, маршрути та приватні тури по Вінниці та Поділлю",
      "en": "Excursions, routes, and private tours around Vinnytsia and Podillia"
    }
  },
  "navigation": {
    "uk": [
      { "label": "Головна", "href": "index.html" },
      { "label": "Екскурсії", "href": "excursions.html" },
      { "label": "Приватні тури", "href": "private-tours.html" },
      { "label": "Про регіон", "href": "about-region.html" },
      { "label": "FAQ", "href": "faq.html" },
      { "label": "Контакти", "href": "contacts.html" }
    ],
    "en": [
      { "label": "Home", "href": "index.html" },
      { "label": "Excursions", "href": "excursions.html" },
      { "label": "Private tours", "href": "private-tours.html" },
      { "label": "About region", "href": "about-region.html" },
      { "label": "FAQ", "href": "faq.html" },
      { "label": "Contacts", "href": "contacts.html" }
    ]
  },
  "home": {
    "hero": {
      "eyebrow": { "uk": "Подорожі Поділлям", "en": "Travel across Podillia" },
      "title": {
        "uk": "Екскурсії по Вінниччині, які хочеться не просто побачити, а прожити",
        "en": "Excursions across Vinnychchyna that you don't just see — you actually experience"
      },
      "text": {
        "uk": "Міські прогулянки, одноденні автобусні маршрути, гастрономічні враження та приватні тури з живими історіями, сильним візуалом і людським сервісом.",
        "en": "City walks, one-day bus routes, gastro experiences, and private tours with vivid storytelling, strong visuals, and human service."
      },
      "primaryCta": { "uk": "Переглянути екскурсії", "en": "Explore excursions" },
      "secondaryCta": { "uk": "Замовити приватний тур", "en": "Request a private tour" },
      "stats": [
        { "uk": "25+ маршрутів", "en": "25+ routes" },
        { "uk": "2 мови супроводу", "en": "2 tour languages" },
        { "uk": "Малі групи й приватні формати", "en": "Small groups & private formats" }
      ]
    },
    "categories": [
      {
        "slug": "city-walks",
        "title": { "uk": "Міські прогулянки", "en": "City walks" },
        "text": {
          "uk": "Архітектура, історії вулиць, єврейська спадщина, модерн і річкові панорами.",
          "en": "Architecture, street stories, Jewish heritage, Art Nouveau, and river panoramas."
        }
      },
      {
        "slug": "day-trips",
        "title": { "uk": "Одноденні виїзди", "en": "One-day trips" },
        "text": {
          "uk": "Комфортні автобусні маршрути до палаців, садиб, парків і малих містечок.",
          "en": "Comfortable bus routes to palaces, estates, parks, and small towns."
        }
      },
      {
        "slug": "gastro",
        "title": { "uk": "Гастро-маршрути", "en": "Gastro routes" },
        "text": {
          "uk": "Подільська кухня, локальні смаки, вино, фермерські продукти й атмосферні зупинки.",
          "en": "Podillian cuisine, local flavors, wine, farm products, and atmospheric stops."
        }
      },
      {
        "slug": "private",
        "title": { "uk": "Приватні тури", "en": "Private tours" },
        "text": {
          "uk": "Для родини, друзів, іноземних гостей або команди — маршрут під ваш темп.",
          "en": "For family, friends, foreign guests, or teams — a route tailored to your pace."
        }
      }
    ],
    "howItWorks": [
      { "uk": "Оберіть формат і маршрут", "en": "Choose your format and route" },
      { "uk": "Підберіть дату та кількість гостей", "en": "Pick a date and number of guests" },
      { "uk": "Отримайте підтвердження та план поїздки", "en": "Receive confirmation and a trip plan" }
    ]
  },
  "featuredTours": [
    {
      "id": "roshen-fountain-evening",
      "title": { "uk": "Вечірня Вінниця та фонтан Roshen", "en": "Evening Vinnytsia and the Roshen Fountain" },
      "category": { "uk": "Міська екскурсія", "en": "City excursion" },
      "duration": { "uk": "3 години", "en": "3 hours" },
      "format": { "uk": "Пішки + автобус", "en": "Walk + bus" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 690, "currency": "грн",
      "image": "https://picsum.photos/seed/vinnytsia-fountain/800/600",
      "excerpt": {
        "uk": "Архітектура центру, історії міста та фінал біля світломузичного фонтану на Південному Бузі.",
        "en": "City-center architecture, local stories, and a finale by the music fountain on the Southern Bug."
      },
      "badges": { "uk": ["Хіт сезону", "Малі групи"], "en": ["Season favorite", "Small groups"] },
      "href": "tour.html"
    },
    {
      "id": "podillia-estates",
      "title": { "uk": "Палаци й садиби Поділля", "en": "Palaces and estates of Podillia" },
      "category": { "uk": "Одноденний виїзд", "en": "One-day trip" },
      "duration": { "uk": "9 годин", "en": "9 hours" },
      "format": { "uk": "Автобус", "en": "Bus" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 1490, "currency": "грн",
      "image": "https://picsum.photos/seed/podillia-estates/800/600",
      "excerpt": {
        "uk": "Маршрут для тих, хто любить історію, архітектуру, парки та неспішні атмосферні зупинки.",
        "en": "A route for travelers who enjoy history, architecture, parks, and atmospheric stops."
      },
      "badges": { "uk": ["Комфортний маршрут", "Фото-локації"], "en": ["Comfort route", "Photo spots"] },
      "href": "tour.html"
    },
    {
      "id": "podillian-tastes",
      "title": { "uk": "Смаки Поділля: гастро-день", "en": "Taste of Podillia: a gastro day" },
      "category": { "uk": "Гастро-тур", "en": "Gastro tour" },
      "duration": { "uk": "6 годин", "en": "6 hours" },
      "format": { "uk": "Авто / мінігрупа", "en": "Car / small group" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 1850, "currency": "грн",
      "image": "https://picsum.photos/seed/podillian-food/800/600",
      "excerpt": {
        "uk": "Локальні продукти, фермерські історії, дегустації та красивий ритм без поспіху.",
        "en": "Local produce, farm stories, tastings, and a beautiful slow-paced day."
      },
      "badges": { "uk": ["Дегустації", "Приватні групи"], "en": ["Tastings", "Private groups"] },
      "href": "tour.html"
    },
    {
      "id": "fortress-kamenets",
      "title": { "uk": "Кам'янець-Подільська фортеця", "en": "Kamianets-Podilskyi Fortress" },
      "category": { "uk": "Одноденний виїзд", "en": "One-day trip" },
      "duration": { "uk": "10 годин", "en": "10 hours" },
      "format": { "uk": "Автобус", "en": "Bus" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 1650, "currency": "грн",
      "image": "https://picsum.photos/seed/kamenets-fortress/800/600",
      "excerpt": {
        "uk": "Середньовічна фортеця, старе місто та мальовниче Смотрицьке каньйоне — один із найкрасивіших маршрутів Поділля.",
        "en": "Medieval fortress, old town, and the scenic Smotrych Canyon — one of Podillia's most beautiful routes."
      },
      "badges": { "uk": ["Топ-маршрут", "WOW-локація"], "en": ["Top route", "WOW location"] },
      "href": "tour.html"
    },
    {
      "id": "vinnytsia-morning",
      "title": { "uk": "Ранкова Вінниця: місто до полудня", "en": "Morning Vinnytsia: the city before noon" },
      "category": { "uk": "Міська екскурсія", "en": "City excursion" },
      "duration": { "uk": "2.5 години", "en": "2.5 hours" },
      "format": { "uk": "Пішки", "en": "Walking" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 490, "currency": "грн",
      "image": "https://picsum.photos/seed/vinnytsia-morning/800/600",
      "excerpt": {
        "uk": "Найкращий формат для тих, хто хоче відчути ритм Вінниці — ринок, кав'ярні, двори, архітектура.",
        "en": "The best format for feeling Vinnytsia's rhythm — market, cafes, courtyards, architecture."
      },
      "badges": { "uk": ["Для новачків", "Живий темп"], "en": ["Beginner-friendly", "Relaxed pace"] },
      "href": "tour.html"
    },
    {
      "id": "wine-podillia",
      "title": { "uk": "Вино й виноробні Поділля", "en": "Wine and wineries of Podillia" },
      "category": { "uk": "Гастро-тур", "en": "Gastro tour" },
      "duration": { "uk": "7 годин", "en": "7 hours" },
      "format": { "uk": "Мінігрупа", "en": "Small group" },
      "language": { "uk": "Укр / Eng", "en": "Ukr / Eng" },
      "priceFrom": 2100, "currency": "грн",
      "image": "https://picsum.photos/seed/wine-podillia/800/600",
      "excerpt": {
        "uk": "Два виноробних господарства, дегустація, обід у садибі та живі розмови з виноробами.",
        "en": "Two wineries, tastings, lunch at an estate, and real conversations with winemakers."
      },
      "badges": { "uk": ["Дегустація", "Преміум досвід"], "en": ["Tasting included", "Premium experience"] },
      "href": "tour.html"
    }
  ],
  "faq": [
    {
      "category": { "uk": "Бронювання", "en": "Booking" },
      "q": { "uk": "Чи можна приєднатися з дитиною?", "en": "Can I join with a child?" },
      "a": {
        "uk": "Так, але ми рекомендуємо цю екскурсію для дітей від 8 років, яким вже цікаві міські історії та вечірній формат.",
        "en": "Yes. We usually recommend this excursion for children aged 8+ who can enjoy city stories and an evening format."
      }
    },
    {
      "category": { "uk": "Погода", "en": "Weather" },
      "q": { "uk": "Що буде у випадку дощу?", "en": "What happens in case of rain?" },
      "a": {
        "uk": "Легка негода не заважає маршруту. У разі сильного дощу ми запропонуємо перенесення або альтернативний формат.",
        "en": "Light rain does not normally affect the route. In case of heavy rain, we offer rescheduling or an alternative format."
      }
    },
    {
      "category": { "uk": "Мова", "en": "Language" },
      "q": { "uk": "Чи можна замовити тур англійською?", "en": "Can I request the tour in English?" },
      "a": {
        "uk": "Так, для більшості маршрутів доступний супровід англійською мовою за попереднім запитом.",
        "en": "Yes. Most routes can be guided in English on prior request."
      }
    },
    {
      "category": { "uk": "Скасування", "en": "Cancellation" },
      "q": { "uk": "Які умови скасування?", "en": "What is the cancellation policy?" },
      "a": {
        "uk": "Безкоштовне скасування можливе за 48 годин до початку. Для приватних турів умови можуть відрізнятися.",
        "en": "Free cancellation is available up to 48 hours before the start. Private tours may have a different policy."
      }
    },
    {
      "category": { "uk": "Оплата", "en": "Payment" },
      "q": { "uk": "Як оплатити екскурсію?", "en": "How do I pay for the tour?" },
      "a": {
        "uk": "Ми приймаємо оплату на картку або через банківський переказ після підтвердження бронювання.",
        "en": "We accept payment by card or bank transfer after booking confirmation."
      }
    },
    {
      "category": { "uk": "Приватні тури", "en": "Private tours" },
      "q": { "uk": "Чи можна замовити індивідуальний маршрут?", "en": "Can I order a custom route?" },
      "a": {
        "uk": "Так! Надішліть нам запит через форму або напишіть у месенджер — ми складемо маршрут під ваші побажання.",
        "en": "Yes! Send us a request via the form or write in messenger — we will build a route to your preferences."
      }
    }
  ],
  "reviews": [
    {
      "name": "Марія", "city": "Львів",
      "text": {
        "uk": "Дуже гарний баланс між фактами й атмосферою. Не перевантажено, але після екскурсії реально відчуваєш місто.",
        "en": "A very good balance between facts and atmosphere. Not overloaded, yet after the tour you genuinely feel the city."
      }
    },
    {
      "name": "James", "city": "London",
      "text": {
        "uk": "Було комфортно навіть для іноземних гостей. Маршрут логічний, темп приємний, фінал біля фонтану справді працює.",
        "en": "Comfortable even for foreign guests. The route is logical, the pace is pleasant, and the fountain finale really works."
      }
    },
    {
      "name": "Ірина", "city": "Київ",
      "text": {
        "uk": "Сайт я б відкрила й вдруге: виглядає спокійно, без метушні, а сама екскурсія звучить переконливо.",
        "en": "I would open this site again: it feels calm, without noise, and the excursion itself sounds convincing."
      }
    }
  ],
  "contacts": {
    "phone": "+380 67 000 00 00",
    "email": "hello@discover-vinnychchyna.example",
    "telegram": "@discovervinnytsia",
    "address": { "uk": "Вінниця, Україна", "en": "Vinnytsia, Ukraine" }
  }
};

// ─── Locale management ───────────────────────────────────────────────────────

window.AppContent = {
  locale: localStorage.getItem('locale') || 'uk',

  t(obj) {
    if (!obj || typeof obj !== 'object') return obj || '';
    return obj[this.locale] || obj['uk'] || '';
  },

  setLocale(lang) {
    this.locale = lang;
    localStorage.setItem('locale', lang);
    document.documentElement.lang = lang;
    this.applyLocale();
  },

  applyLocale() {
    const lang = this.locale;
    // Update all [data-uk] / [data-en] elements
    document.querySelectorAll('[data-uk]').forEach(el => {
      // Skip elements that contain child elements (e.g. buttons with SVG icons)
      if (el.children.length > 0) return;
      const val = el.dataset[lang] || el.dataset.uk;
      if (val) el.textContent = val;
    });
    // Update lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    // Update navigation
    const nav = CONTENT.navigation[lang];
    document.querySelectorAll('[data-nav-list]').forEach(ul => {
      ul.innerHTML = nav.map(item => {
        const active = window.location.href.includes(item.href) || (item.href === 'index.html' && (window.location.href.endsWith('/') || window.location.href.endsWith('index.html')));
        return `<li><a href="${item.href}"${active ? ' aria-current="page"' : ''}>${item.label}</a></li>`;
      }).join('');
    });
    // Trigger custom event for page-specific updates
    document.dispatchEvent(new CustomEvent('localechange', { detail: { lang } }));
  },

  getData() { return CONTENT; }
};
