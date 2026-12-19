/* Furkan Yeni · site behaviour (no dependencies) */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- i18n ---------- */
  // English lives in the HTML; Turkish strings are below. Keys match data-i18n.
  var TR = {
    'skip': 'İçeriğe geç',
    'theme': 'Temayı değiştir',
    'menu': 'Menü',
    'nav.about': 'hakkımda',
    'nav.projects': 'projeler',
    'nav.experience': 'deneyim',
    'nav.contact': 'iletişim',
    'hero.lead': 'İlkokul yıllarımda Google\'da bir şey araştırırken yanlışlıkla bir web sayfasının kaynak kodunu açtım ve o kodların ne olduğunu anlamaya çalıştım. O merak, teknolojiden yazılım mühendisliğine uzanan bir yolculuğa dönüştü. Bugün test otomasyonu, mobil uygulamalar ve küçük oyunlar geliştiriyorum.',
    'hero.role': 'QA Mühendisi &amp; Indie&nbsp;Maker.',
    'hero.cta1': 'Projeleri gör',
    'hero.cta2': 'İletişime geç',
    'bento.now': 'şu an',
    'bento.today': 'bugün',
    'projects.title': 'Geliştirdiklerim ve test ettiklerim',
    'projects.filter': 'Projeleri filtrele',
    'filter.all': 'Tümü',
    'filter.game': 'Oyunlar',
    'filter.test': 'Test otomasyonu',
    'filter.mobile': 'Mobil',
    'filter.web': 'Web',
    'p.stickhop.sub': 'Kısa molalar için küçük oyunlar.',
    'p.stickhop': 'iPhone ve iPad için sonsuz bir stickman koşu oyunu. Zıplamak için dokun, yüksek zıplamak için basılı tut, havada dokunarak aşağı dal. Game Center skor tabloları var, zorunlu reklam yok.',
    'p.page': 'Oyun sayfası',
    'p.soon': 'Yakında',
    'p.blotlet': 'Tek elle oynanan bir oyun: ıslak defter kağıdında bir mürekkep damlasısın. Basılı tut, yayıl. Bırak, ak. Mürekkebini idareli kullan. Her tur bir mürekkep ağacı tablosu bırakır.',
    'bento.blotlet': 'Islak defter kağıdında akan bir mürekkep damlası hakkında, tek elle oynanan bir oyun. Basılı tut, yayıl. Bırak, ak.',
    'p.peek': 'Göz at',
    'p.privacy': 'Gizlilik',
    'p.site': 'Test sitesi ↗',
    'p.swag': 'SwagLabs demo mağazası için UI testleri: giriş, hata kontrolü ve uçtan uca satın alma akışı. Maven ile istenen tarayıcıda çalışır.',
    'p.demoqa': 'demoqa.com üzerinde form doldurma, dosya yükleme ve indirme senaryolarının testleri.',
    'p.reqres': 'reqres.in örnek API\'si üzerinde Rest Assured ile yazılmış GET, POST, PUT, PATCH ve DELETE istek testleri.',
    'p.weather.t': 'Hava Durumu Uygulaması',
    'p.weather': 'Kullanıcının yazdığı şehrin hava durumunu API\'den çekip gösteren bir Flutter uygulaması.',
    'p.flask': 'Dış IP adresinden konumunu bulup yerel hava durumunu otomatik gösteren bir Flask web uygulaması.',
    'exp.title': 'Çalıştığım yerler',
    'exp.ruul.when': 'Haz 2022 — devam ediyor',
    'exp.ruul': 'Ürün genelinde test otomasyonu ve manuel test.',
    'exp.radity.when': 'Eki 2021 — Kas 2021',
    'exp.radity': 'Touch projesini Flutter ile geliştirdim.',
    'exp.sarp.when': 'Ağu 2021 — Eyl 2021',
    'exp.intern': 'Yazılım Stajyeri',
    'exp.sarp': 'Python Flask ile bir hava durumu uygulaması geliştirdim, torrent ağındaki IP adreslerinin tespiti ve raporlanması üzerinde çalıştım.',
    'exp.bgs.when': 'Tem 2020 — Ağu 2020',
    'exp.bgs': 'Flutter ile mobil uygulama geliştirmeyi öğrendim ve şirketin uygulaması için bir arayüz geliştirdim.',
    'contact.title1': 'Aklına takılan',
    'contact.title2': 'bir şey mi var?',
    'contact.lead': 'Projelerim, test otomasyonu ya da oyunlarım hakkında sormak istediğin bir şey varsa yaz. Her mesajı okuyorum.',
    'contact.cta': 'E-posta gönder',
    'contact.email': 'e-posta',
    'contact.phone': 'telefon'
  };

  var EN = {};
  var nodes = document.querySelectorAll('[data-i18n]');
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  nodes.forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
  ariaNodes.forEach(function (el) { EN[el.dataset.i18nAria] = el.getAttribute('aria-label'); });

  var TITLES = {
    en: 'Furkan Yeni · QA Engineer & Indie Maker',
    tr: 'Furkan Yeni · QA Mühendisi & Indie Maker'
  };

  function setLang(lang) {
    var dict = lang === 'tr' ? TR : EN;
    nodes.forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v != null) el.innerHTML = v;
    });
    ariaNodes.forEach(function (el) {
      var v = dict[el.dataset.i18nAria];
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('img[data-src-tr]').forEach(function (img) {
      if (!img.dataset.srcEn) img.dataset.srcEn = img.getAttribute('src');
      img.setAttribute('src', lang === 'tr' ? img.dataset.srcTr : img.dataset.srcEn);
    });
    root.lang = lang;
    document.title = TITLES[lang];
    document.querySelectorAll('.lang-switch [data-lang]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.lang === lang);
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  setLang(root.lang === 'tr' ? 'tr' : 'en');
  document.querySelector('.lang-switch').addEventListener('click', function () {
    setLang(root.lang === 'tr' ? 'en' : 'tr');
  });

  /* ---------- Theme ---------- */
  var meta = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    root.dataset.theme = t;
    if (meta) meta.content = t === 'light' ? '#f7f7f9' : '#0a0b0f';
  }
  applyTheme(root.dataset.theme || 'dark');
  document.querySelector('.theme-toggle').addEventListener('click', function () {
    var t = root.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(t);
    try { localStorage.setItem('theme', t); } catch (e) {}
  });

  /* ---------- Nav: scrolled state, mobile menu, active link ---------- */
  var nav = document.querySelector('.nav');
  var links = document.getElementById('nav-links');
  var menuBtn = document.querySelector('.menu-btn');

  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  menuBtn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      links.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  var navAnchors = links.querySelectorAll('a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navAnchors.forEach(function (a) {
          a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Project filter ---------- */
  var chips = document.querySelectorAll('.chip');
  var projects = document.querySelectorAll('.project');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
      projects.forEach(function (p) {
        var show = f === 'all' || p.dataset.cat.split(' ').indexOf(f) !== -1;
        p.hidden = !show;
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min((i % 6) * 60, 300) + 'ms';
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Cursor glow + card spotlight (fine pointers only) ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  if (fine && !reduce) {
    var glow = document.querySelector('.cursor-glow');
    var x = 0, y = 0, raf = 0;
    window.addEventListener('pointermove', function (e) {
      x = e.clientX; y = e.clientY;
      glow.classList.add('on');
      if (!raf) raf = requestAnimationFrame(function () {
        glow.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        raf = 0;
      });
    }, { passive: true });
    document.addEventListener('pointerleave', function () { glow.classList.remove('on'); });

    document.querySelectorAll('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
