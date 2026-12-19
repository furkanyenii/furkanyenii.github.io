/* Picks EN or TR before paint and wires the language switch.
   Order: URL hash (#en / #tr), ?lang=, saved choice, browser language. */
(function () {
  var d = document.documentElement;
  function pick() {
    var h = location.hash.replace('#', '');
    if (h === 'tr' || h === 'en') return h;
    if (h === 'support') return 'en';
    if (h === 'destek') return 'tr';
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'tr' || q === 'en') return q;
      var s = localStorage.getItem('lang');
      if (s === 'tr' || s === 'en') return s;
    } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  }
  function set(l, save) {
    d.dataset.lang = l;
    d.lang = l;
    var t = d.getAttribute('data-title-' + l);
    if (t) document.title = t;
    var imgs = document.querySelectorAll('img[data-src-tr]');
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      if (!im.dataset.srcEn) im.dataset.srcEn = im.getAttribute('src');
      im.setAttribute('src', l === 'tr' ? im.dataset.srcTr : im.dataset.srcEn);
    }
    var btns = document.querySelectorAll('.lang button');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(btns[i].value === l));
    if (save) { try { localStorage.setItem('lang', l); } catch (e) {} }
  }
  d.classList.add('js');
  set(pick(), false);

  document.addEventListener('DOMContentLoaded', function () {
    set(d.dataset.lang, false);
    var btns = document.querySelectorAll('.lang button');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        set(this.value, true);
        if (location.hash === '#en' || location.hash === '#tr') history.replaceState(null, '', '#' + this.value);
      });
    }
  });
  window.addEventListener('hashchange', function () {
    var h = location.hash.replace('#', '');
    if (h === 'tr' || h === 'en') set(h, true);
  });
})();
