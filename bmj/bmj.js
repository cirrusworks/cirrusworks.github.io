/* Toko Sembako BMJ: menu, animasi muncul, status buka/tutup (WIB), tombol WA melayang. */
(function () {
  'use strict';
  document.body.classList.remove('no-js');

  // Header: garis bawah saat discroll, menu HP (burger)
  var hdr = document.getElementById('hdr');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  if (hdr) {
    var cekScroll = function () { hdr.classList.toggle('scrolled', window.scrollY > 10); };
    window.addEventListener('scroll', cekScroll, { passive: true });
    cekScroll();
  }
  if (hdr && burger && menu) {
    burger.addEventListener('click', function () {
      var buka = hdr.classList.toggle('menu-buka');
      burger.setAttribute('aria-expanded', buka ? 'true' : 'false');
      burger.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        hdr.classList.remove('menu-buka');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Buka menu');
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && hdr.classList.contains('menu-buka')) {
        hdr.classList.remove('menu-buka');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }

  // Animasi muncul saat discroll
  var el = document.querySelectorAll('.muncul');
  if (!('IntersectionObserver' in window)) {
    for (var a = 0; a < el.length; a++) el[a].classList.add('on');
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    for (var b = 0; b < el.length; b++) {
      el[b].style.transitionDelay = (b % 4) * 70 + 'ms';
      io.observe(el[b]);
    }
  }

  // Status buka/tutup berdasarkan jam WIB (buka 08.00, tutup 17.30)
  var BUKA = 8 * 60, TUTUP = 17 * 60 + 30;
  function menitWIB() {
    try {
      var bagian = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var j = 0, m = 0;
      for (var i = 0; i < bagian.length; i++) {
        if (bagian[i].type === 'hour') j = parseInt(bagian[i].value, 10) % 24;
        if (bagian[i].type === 'minute') m = parseInt(bagian[i].value, 10);
      }
      return j * 60 + m;
    } catch (err) {
      var d = new Date();
      return ((d.getUTCHours() + 7) % 24) * 60 + d.getUTCMinutes();
    }
  }
  function perbaruiStatus() {
    var st = document.querySelectorAll('[data-status-toko]');
    var t = menitWIB(), buka = t >= BUKA && t < TUTUP;
    var teks = buka ? 'Buka sekarang, tutup 17.30'
      : (t < BUKA ? 'Sedang tutup, buka 08.00' : 'Sedang tutup, buka besok 08.00');
    for (var i = 0; i < st.length; i++) {
      st[i].textContent = teks;
      st[i].classList.toggle('buka', buka);
      st[i].classList.toggle('tutup', !buka);
    }
  }
  perbaruiStatus();
  setInterval(perbaruiStatus, 60000);

  // Tombol WhatsApp melayang disembunyikan selama tombol di hero masih terlihat
  var melayang = document.querySelector('.wa-melayang');
  var aksiAtas = document.querySelector('.aksi-atas');
  if (melayang && aksiAtas && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      melayang.classList.toggle('sembunyi', es[0].isIntersecting);
    }).observe(aksiAtas);
  }

  var thn = document.getElementById('thn');
  if (thn) thn.textContent = String(new Date().getFullYear());
})();
