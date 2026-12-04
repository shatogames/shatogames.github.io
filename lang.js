// TR/EN toggle: hides the other language's [lang] blocks via CSS. Choice is remembered.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var auto = (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  function set(v) { root.setAttribute('data-lang', v); root.lang = v; }
  set(saved === 'tr' || saved === 'en' ? saved : auto);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-set-lang]');
    if (!b) return;
    var v = b.getAttribute('data-set-lang');
    set(v);
    try { localStorage.setItem('lang', v); } catch (err) {}
  });
})();
