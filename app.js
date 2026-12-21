(function () {
  'use strict';

  // All destination links live here. They open in a separate browser view
  // (target=_blank), which has its own Close/Done button back to the app.
  var LINKS = [
    { label: 'Clock in / out', url: 'https://mytlc.bestbuy.com', icon: 'clock' },
    { label: 'Workday', url: 'https://www.myworkday.com/wday/authgwy/bestbuy/login.htmld', icon: 'briefcase' },
    { label: 'Benefits', url: 'https://worklife.alight.com/ah-angular-afirst-web/#/web/bestbuy/login?forkPage=false', icon: 'heart' },
    { label: 'Learning', url: 'https://bbylearningnetwork.com/', icon: 'book' },
    { label: '401(k)', url: 'https://my.voya.com/myvoyageui/#/workplace-dashboard', icon: 'coin' }
  ];

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var ICONS = {
    clock: SVG_OPEN + '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    heart: SVG_OPEN + '<path d="M12 21C12 21 4 14 4 9.5C4 7 6 5 8.5 5C10 5 11.5 6 12 7.5C12.5 6 14 5 15.5 5C18 5 20 7 20 9.5C20 14 12 21 12 21Z"/></svg>',
    book: SVG_OPEN + '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
    briefcase: SVG_OPEN + '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>',
    coin: SVG_OPEN + '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-.8-1.5-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8.9 2.8 2.1-1.2 2-2.8 2c-1.3 0-2.3-.5-2.8-1.3"/><line x1="12" y1="6" x2="12" y2="7.9"/><line x1="12" y1="16.1" x2="12" y2="18"/></svg>'
  };

  var app = document.getElementById('app');
  var banner = document.getElementById('offline-banner');
  var backBtn = document.getElementById('back-btn');
  var themeBtn = document.getElementById('theme-btn');

  // Theme: Auto (follow the phone), Light (Best Buy blue) or Dark (black and orange).
  // Only this one word is saved on the phone.
  var THEMES = ['auto', 'light', 'dark'];
  var THEME_NAMES = { auto: 'Auto', light: 'Light', dark: 'Dark' };
  var THEME_ICONS = {
    auto: SVG_OPEN + '<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg>',
    light: SVG_OPEN + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    dark: SVG_OPEN + '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>'
  };
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getTheme() {
    try {
      var t = localStorage.getItem('theme');
      return THEMES.indexOf(t) >= 0 ? t : 'auto';
    } catch (e) { return 'auto'; }
  }

  function applyTheme(t) {
    var root = document.documentElement;
    if (t === 'auto') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', t);
    var isDark = t === 'dark' || (t === 'auto' && darkQuery && darkQuery.matches);
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', isDark ? '#111111' : '#0046BE');
    themeBtn.innerHTML = THEME_ICONS[t]; // constant SVG only
    themeBtn.appendChild(document.createTextNode(THEME_NAMES[t]));
    themeBtn.setAttribute('aria-label', 'Theme: ' + THEME_NAMES[t] + '. Tap to change.');
  }

  themeBtn.addEventListener('click', function () {
    var next = THEMES[(THEMES.indexOf(getTheme()) + 1) % THEMES.length];
    try {
      if (next === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch (e) {}
    applyTheme(next);
  });
  if (darkQuery && darkQuery.addEventListener) {
    darkQuery.addEventListener('change', function () { applyTheme(getTheme()); });
  }
  applyTheme(getTheme());

  app.setAttribute('tabindex', '-1');

  var navigatedInApp = false;
  var firstRender = true;

  function resolveRoute() {
    return location.hash === '#/about' ? 'about' : 'home';
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function renderHome() {
    app.textContent = '';
    var grid = el('div', 'grid');

    LINKS.forEach(function (link) {
      var a = el('a', 'tile');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      var icon = el('span', 'tile-icon');
      icon.innerHTML = ICONS[link.icon]; // constant SVG only
      a.appendChild(icon);
      a.appendChild(el('span', 'tile-label', link.label));
      grid.appendChild(a);
    });

    var aboutP = el('p', 'about-link');
    var aboutA = el('a', '', 'About');
    aboutA.href = '#/about';
    aboutP.appendChild(aboutA);

    app.appendChild(grid);
    app.appendChild(aboutP);
  }

  function renderAbout() {
    app.textContent = '';
    var section = el('section', 'about');
    section.appendChild(el('h2', '', 'About'));
    section.appendChild(el('p', '', 'Shift Hub is an unofficial personal shortcut app. It is not made by or affiliated with Best Buy.'));
    section.appendChild(el('p', '', 'It never stores logins or passwords. Each site uses its own login page.'));
    section.appendChild(el('p', '', 'The theme button in the top bar switches between Auto (follows your phone), Light and Dark.'));
    section.appendChild(el('p', '', "Tap a button to open that site. It opens in a browser view on top of the app. Tap X, Close or Done, or switch back to Shift Hub, to return here."));
    app.appendChild(section);
  }

  function render() {
    if (resolveRoute() === 'about') {
      document.title = 'About \u2013 Shift Hub';
      backBtn.hidden = false;
      renderAbout();
    } else {
      document.title = 'Shift Hub';
      backBtn.hidden = true;
      renderHome();
    }
    if (!firstRender) app.focus();
    firstRender = false;
  }

  function updateOnline() {
    banner.hidden = navigator.onLine;
  }

  if (!location.hash) {
    history.replaceState(null, '', '#/');
  }

  window.addEventListener('hashchange', function () {
    navigatedInApp = true;
    render();
  });
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);

  backBtn.addEventListener('click', function () {
    // If About was opened directly, history.back() would leave the app.
    if (navigatedInApp) {
      history.back();
    } else {
      location.replace('#/');
    }
  });

  render();
  updateOnline();

  // Service worker: lets the app open offline. Moved here from index.html so no inline scripts are needed.
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(function () {});
      // When a new version takes over, reload once so it shows right away.
      var hadController = !!navigator.serviceWorker.controller;
      var reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (hadController && !reloaded) { reloaded = true; location.reload(); }
      });
    });
  }
})();
