/* Cirrus Works: isi produk, tautan kontak, menu HP, tab layanan, dan orbit logo. Isi website diubah di data-situs.js. */
(function () {
  'use strict';
  var INFO = window.SITUS.info, PRODUK = window.SITUS.produk;
  var LABEL = { live: 'Aktif', dev: 'Dalam Pengembangan', new: 'Baru' };
  var hemat = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s) { return document.querySelector(s); }
  function semua(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function buat(tag, kelas, teks) {
    var el = document.createElement(tag);
    if (kelas) el.className = kelas;
    if (teks != null) el.textContent = teks;
    return el;
  }
  function ikon(nama) {
    var NS = 'http://www.w3.org/2000/svg', s = document.createElementNS(NS, 'svg'), u = document.createElementNS(NS, 'use');
    s.setAttribute('class', 'ikon ci-' + nama); s.setAttribute('aria-hidden', 'true');
    u.setAttribute('href', '#ci-' + nama); s.appendChild(u);
    return s;
  }
  function tautan(kelas, url, teks) {
    var a = buat('a', kelas, teks);
    a.href = url;
    if (/^https:/.test(url)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  /* ---------- produk ---------- */
  function kotakLogo(p) {
    var k = buat('span', 'prd-logo' + (p.lebar ? ' lebar' : '')), im = buat('img');
    im.alt = ''; im.loading = 'lazy'; im.decoding = 'async';
    im.addEventListener('error', function () { im.remove(); k.textContent = p.inisial || p.nama.slice(0, 2).toUpperCase(); });
    im.src = p.logo;
    k.appendChild(im);
    return k;
  }
  PRODUK.forEach(function (p) {
    var kartu = tautan('prd', p.url), isi = buat('span', 'prd-isi'), judul = buat('span', 'prd-judul');
    var status = LABEL[p.status] ? p.status : 'live', aksi = buat('span', 'prd-aksi', p.tombol || 'Lihat');
    judul.appendChild(buat('b', '', p.nama));
    judul.appendChild(buat('span', 'cbadge cbadge--' + status, LABEL[status]));
    aksi.appendChild(ikon('panah'));
    isi.appendChild(judul); isi.appendChild(buat('span', 'prd-ket', p.ket)); isi.appendChild(aksi);
    kartu.appendChild(kotakLogo(p)); kartu.appendChild(isi);
    $('#listProduk').appendChild(kartu);
    $('#ftProduk').appendChild(tautan('', p.url, p.nama));
  });

  /* ---------- WhatsApp & Instagram ---------- */
  var waNo = INFO.wa.replace(/\D/g, '').replace(/^0/, '62');
  semua('a.wa').forEach(function (a) { a.href = 'https://wa.me/' + waNo + '?text=' + encodeURIComponent(a.dataset.pesan || INFO.pesanWa); });
  semua('a.ig').forEach(function (a) { a.href = INFO.instagram; });
  $('#ftWa').textContent = 'WhatsApp ' + INFO.wa.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
  $('#ftIg').textContent = INFO.igNama;
  $('#thn').textContent = new Date().getFullYear();

  /* ---------- menu HP ---------- */
  var hdr = $('#hdr'), burger = $('#burger');
  function bukaMenu(ya) {
    hdr.classList.toggle('buka', ya);
    burger.setAttribute('aria-expanded', String(ya));
    burger.setAttribute('aria-label', ya ? 'Tutup menu' : 'Buka menu');
  }
  burger.addEventListener('click', function () { bukaMenu(!hdr.classList.contains('buka')); });
  $('#menu').addEventListener('click', function (e) { if (e.target.closest('a')) bukaMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('buka')) { bukaMenu(false); burger.focus(); } });

  /* ---------- tab layanan ---------- */
  var tab = semua('.tab');
  function pilih(id, fokus) {
    tab.forEach(function (t) {
      var ya = t.getAttribute('aria-controls') === id;
      t.setAttribute('aria-selected', String(ya)); t.tabIndex = ya ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !ya;
      if (ya && fokus) t.focus();
    });
  }
  tab.forEach(function (t, i) {
    t.addEventListener('click', function () { pilih(t.getAttribute('aria-controls')); });
    t.addEventListener('keydown', function (e) {
      var geser = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!geser) return;
      e.preventDefault();
      pilih(tab[(i + geser + tab.length) % tab.length].getAttribute('aria-controls'), true);
    });
  });
  // tautan lama seperti #svc-app tetap membuka tab yang tepat
  pilih(tab.some(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; }) ? location.hash.slice(1) : 'svc-web');

  /* ---------- orbit: chip layanan mengelilingi logo ---------- */
  var orbit = $('#orbit'), chip = semua('.chip'), PUTARAN = 36;   // detik per putaran
  var sudut = -Math.PI / 2, jeda = false, last = null, bingkai = 0, uk;
  function ukur() {
    var cw = Math.max.apply(null, chip.map(function (c) { return c.offsetWidth; })), ch = chip[0].offsetHeight;
    var rx = Math.min(orbit.clientWidth / 2 - cw / 2 - 4, 210);
    uk = { x: rx, y: Math.max($('.logo-hero').offsetWidth / 2 + ch / 2 + 10, Math.min(orbit.clientHeight / 2 - ch / 2 - 6, rx * 0.8)) };
  }
  function gambar() {
    chip.forEach(function (c, i) {
      var a = sudut + i * 2 * Math.PI / chip.length, dekat = (Math.sin(a) + 1) / 2;   // 0 = atas/belakang, 1 = bawah/depan
      c.style.transform = 'translate(-50%,-50%) translate(' + (Math.cos(a) * uk.x).toFixed(1) + 'px,' + (Math.sin(a) * uk.y).toFixed(1) + 'px) scale(' + (0.9 + dekat * 0.12).toFixed(3) + ')';
      c.style.zIndex = dekat > 0.5 ? 3 : 1;
    });
  }
  function jalan(t) {
    if (last != null && !jeda) sudut += (t - last) / 1000 * (2 * Math.PI / PUTARAN);
    last = t; gambar(); bingkai = requestAnimationFrame(jalan);
  }
  chip.forEach(function (c) {
    ['mouseenter', 'focus'].forEach(function (n) { c.addEventListener(n, function () { jeda = true; }); });
    ['mouseleave', 'blur'].forEach(function (n) { c.addEventListener(n, function () { jeda = false; }); });
    c.addEventListener('click', function () { pilih(c.dataset.tab); });
  });
  addEventListener('resize', function () { ukur(); gambar(); });
  ukur(); gambar();
  if (document.fonts) document.fonts.ready.then(function () { ukur(); gambar(); });
  if (!hemat) {
    var logo = window.LogoCirrus && window.LogoCirrus($('#logoAnim'), $('#logoDiam'));
    new IntersectionObserver(function (es) {
      var terlihat = es[0].isIntersecting;
      if (logo) logo.putar(terlihat);
      cancelAnimationFrame(bingkai); last = null;
      if (terlihat) bingkai = requestAnimationFrame(jalan);
    }).observe(orbit);
  }
})();
