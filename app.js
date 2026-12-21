(function () {
  'use strict';

  // All destination links live here. They open in a separate browser view
  // (target=_blank), which has its own Close/Done button back to the app.
  var LINKS = [
    { label: 'Clock in / out', url: 'https://mytlc.bestbuy.com', icon: 'clock' },
    { label: 'Benefits', url: 'https://worklife.alight.com/ah-angular-afirst-web/#/web/bestbuy/login?forkPage=false', icon: 'heart' },
    { label: 'Learning', url: 'http://bbylearningnetwork.com/', icon: 'book' },
    { label: '401(k)', url: 'https://my.voya.com/myvoyageui/#/workplace-dashboard', icon: 'coin' }
  ];

  var SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">';
  var ICONS = {
    clock: SVG_OPEN + '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>',
    heart: SVG_OPEN + '<path d="M12 21C12 21 4 14 4 9.5C4 7 6 5 8.5 5C10 5 11.5 6 12 7.5C12.5 6 14 5 15.5 5C18 5 20 7 20 9.5C20 14 12 21 12 21Z"/></svg>',
    book: SVG_OPEN + '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>',
    coin: SVG_OPEN + '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-.8-1.5-1.3-2.8-1.3-1.6 0-2.8.8-2.8 2s1.2 1.7 2.8 2.1 2.8.9 2.8 2.1-1.2 2-2.8 2c-1.3 0-2.3-.5-2.8-1.3"/><line x1="12" y1="6" x2="12" y2="7.9"/><line x1="12" y1="16.1" x2="12" y2="18"/></svg>'
  };

  var app = document.getElementById('app');
  var banner = document.getElementById('offline-banner');
  var backBtn = document.getElementById('back-btn');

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
})();
