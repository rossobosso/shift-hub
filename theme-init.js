// Runs before the page draws, so a saved Light or Dark theme shows without a flash.
// Kept as its own file (not inline) so the Content Security Policy can block all inline scripts.
(function () {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
  } catch (e) {}
})();
