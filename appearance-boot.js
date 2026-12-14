// Maca: show the stored light or dark choice before the first paint.
// A plain script in <head>, so it runs before the page is drawn; the app's
// module script runs too late and would flash the wrong theme. Keep in step
// with src/lib/appearance.ts (key, values, colours), which takes over after.
(function () {
  try {
    var value = localStorage.getItem('maca:appearance');
    if (value !== 'light' && value !== 'dark') return;
    document.documentElement.setAttribute('data-theme', value);
    var color = value === 'dark' ? '#121614' : '#EDF0EB';
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', color);
  } catch (e) {
    // localStorage refused (some private modes): show the system theme.
  }
})();
