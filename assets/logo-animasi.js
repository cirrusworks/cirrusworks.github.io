/* Animasi logo Cirrus: logo asli, bata LEGO, piksel 8-bit, serbuk, lalu kembali ke logo asli.
   Digambar langsung dari file logo, jadi tidak perlu GIF/WebP besar. */
window.LogoCirrus = function (kanvas, gambarLogo) {
  'use strict';
  var S = 400, BATA = 16, PIKSEL = 8, JUMLAH_SERBUK = 3600, FPS = 30;
  var WARNA = { c: [4, 210, 230], m: [255, 14, 130] };
  var BABAK = [['asli', 1.4], ['keLego', 1], ['lego', 1.2], ['kePiksel', 0.9], ['piksel', 1], ['buyar', 1], ['kumpul', 1]];
  var TOTAL = BABAK.reduce(function (a, b) { return a + b[1]; }, 0);
  var ctx = kanvas.getContext('2d'), logo, bata = [], piksel = [], serbuk = [], ubin = {};
  var aktif = false, siap = false, waktu = 0, last = 0;

  function lembut(t) { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }
  function keluar(t) { t = Math.min(1, Math.max(0, t)); return 1 - Math.pow(1 - t, 3); }
  function pantul(t) { t = Math.min(1, Math.max(0, t)) - 1; return 1 + 2.7 * t * t * t + 1.7 * t * t; }
  function rgb(w, f) { return 'rgb(' + WARNA[w].map(function (v) { return Math.min(255, Math.round(v * f)); }).join(',') + ')'; }
  function kanvasBaru(n) { var k = document.createElement('canvas'); k.width = k.height = n; return k; }

  function sel(data, n, ambang) {
    var hasil = [];
    for (var y = 0; y < S; y += n) for (var x = 0; x < S; x += n) {
      var a = 0, r = 0, b = 0;
      for (var j = y; j < y + n; j++) for (var i = x; i < x + n; i++) {
        var o = (j * S + i) * 4; a += data[o + 3]; r += data[o] * data[o + 3]; b += data[o + 2] * data[o + 3];
      }
      if (a / (n * n * 255) > ambang) hasil.push({ x: x, y: y, w: r > b ? 'm' : 'c', d: 0 });
    }
    return hasil;
  }
  function buatUbin(w) {
    var s = BATA * 4, k = kanvasBaru(s), c = k.getContext('2d'), m = s / 2, r = s * 0.28;
    function bulat(dx, dy, jari, f) { c.fillStyle = rgb(w, f); c.beginPath(); c.arc(m + dx, m + dy, jari, 0, 7); c.fill(); }
    c.fillStyle = rgb(w, 0.78); c.fillRect(2, 2, s - 4, s - 4);
    c.fillStyle = rgb(w, 1.12); c.fillRect(2, 2, s - 7, s - 7);
    c.fillStyle = rgb(w, 1); c.fillRect(6, 6, s - 11, s - 11);
    bulat(s * 0.03, s * 0.07, r, 0.55); bulat(0, 0, r, 1.05); bulat(-r * 0.25, -r * 0.25, r * 0.72, 1.45); bulat(0, 0, r * 0.75, 1);
    return k;
  }
  function siapkan() {
    logo = kanvasBaru(S);
    var c = logo.getContext('2d', { willReadFrequently: true }), sisi = 360;
    c.drawImage(gambarLogo, (S - sisi) / 2, (S - sisi) / 2, sisi, sisi);
    var data = c.getImageData(0, 0, S, S).data, isi = [];
    bata = sel(data, BATA, 0.4); piksel = sel(data, PIKSEL, 0.45);
    bata.forEach(function (b) { b.d = (1 - b.y / S) * 0.3 + b.x / S * 0.2 + Math.random() * 0.1; });
    piksel.forEach(function (p) { p.d = (p.x + p.y) / (2 * S) * 0.4 + Math.random() * 0.15; });
    for (var i = 0; i < S * S; i++) if (data[i * 4 + 3] > 128) isi.push(i);
    for (var n = 0; n < JUMLAH_SERBUK; n++) {
      var p = isi[Math.random() * isi.length | 0], x = p % S, y = p / S | 0;
      serbuk.push({ x: x, y: y, w: data[p * 4] > data[p * 4 + 2] ? 'm' : 'c', a: Math.atan2(y - S / 2, x - S / 2) + (Math.random() - 0.5) * 1.6, v: 15 + Math.random() * 40, d: (x + y) / (2 * S) * 0.4 + Math.random() * 0.2 });
    }
    serbuk.sort(function (a, b) { return a.w < b.w ? -1 : a.w > b.w ? 1 : 0; });
    ubin = { c: buatUbin('c'), m: buatUbin('m') };
  }

  function gbrLogo(alfa) { ctx.globalAlpha = alfa; ctx.drawImage(logo, 0, 0); ctx.globalAlpha = 1; }
  function gbrLego(t, alfa) {
    bata.forEach(function (b) {
      var p = (t - b.d) / 0.4; if (p <= 0) return;
      var s = BATA * (0.6 + 0.4 * pantul(p));
      ctx.globalAlpha = Math.min(1, p * 2) * alfa;
      ctx.drawImage(ubin[b.w], b.x + (BATA - s) / 2, b.y - 50 * (1 - keluar(p)) + (BATA - s) / 2, s, s);
    });
    ctx.globalAlpha = 1;
  }
  function gbrPiksel(t, alfa) {
    piksel.forEach(function (q) {
      var p = lembut((t - q.d) / 0.45); if (p <= 0) return;
      var s = BATA + (PIKSEL + 0.8 - BATA) * p, bx = Math.floor(q.x / BATA) * BATA + BATA / 2, by = Math.floor(q.y / BATA) * BATA + BATA / 2;
      ctx.globalAlpha = Math.min(1, 0.3 + p) * alfa; ctx.fillStyle = rgb(q.w, 1);
      ctx.fillRect(bx + (q.x + PIKSEL / 2 - bx) * p - s / 2, by + (q.y + PIKSEL / 2 - by) * p - s / 2, s, s);
    });
    ctx.globalAlpha = 1;
  }
  function gbrSerbuk(t, balik) {
    var w = '';
    ctx.globalAlpha = 0.85;
    serbuk.forEach(function (q) {
      var e = balik ? 1 - lembut((t - (0.6 - q.d)) / 0.4) : keluar((t - q.d) / 0.6), a = q.a + e * 1.2;
      if (q.w !== w) { w = q.w; ctx.fillStyle = rgb(w, 1); }
      ctx.fillRect(q.x + Math.cos(a) * q.v * e, q.y + Math.sin(a) * q.v * e - 18 * e, 4, 4);
    });
    ctx.globalAlpha = 1;
  }
  var GAMBAR = {
    asli: function () { gbrLogo(1); },
    keLego: function (t) { gbrLogo(1 - lembut(t * 1.6)); gbrLego(t, 1); },
    lego: function () { gbrLego(2, 1); },
    kePiksel: function (t) { gbrLego(2, 1 - lembut(t * 1.3)); gbrPiksel(t, 1); },
    piksel: function () { gbrPiksel(2, 1); },
    buyar: function (t) { gbrPiksel(2, 1 - lembut(t * 3)); gbrSerbuk(t, false); },
    kumpul: function (t) { gbrSerbuk(t, true); gbrLogo(lembut((t - 0.75) / 0.25)); }
  };
  function lukis(detik) {
    var i = 0; detik %= TOTAL;
    while (detik >= BABAK[i][1]) { detik -= BABAK[i][1]; i++; }
    ctx.setTransform(kanvas.width / S, 0, 0, kanvas.height / S, 0, 0);
    ctx.clearRect(0, 0, S, S);
    GAMBAR[BABAK[i][0]](detik / BABAK[i][1]);
  }
  function putaran(t) {
    if (!aktif) return;
    if (t - last >= 1000 / FPS - 2) { waktu += Math.min(0.1, (t - last) / 1000); last = t; lukis(waktu); }
    requestAnimationFrame(putaran);
  }
  function mulai() {
    if (siap) return true;
    if (!gambarLogo.complete || !gambarLogo.naturalWidth) return false;
    try { siapkan(); } catch (e) { return false; }   // logo diam tetap tampil
    kanvas.width = kanvas.height = Math.round(kanvas.clientWidth * Math.min(2, devicePixelRatio || 1));
    lukis(0); kanvas.classList.add('siap'); gambarLogo.classList.add('sembunyi');
    return (siap = true);
  }
  function putar(ya) {
    if (ya && !mulai()) { gambarLogo.addEventListener('load', function () { putar(true); }, { once: true }); return; }
    if (ya && !aktif) { aktif = true; last = performance.now(); requestAnimationFrame(putaran); }
    if (!ya) aktif = false;
  }
  return { putar: putar, lukis: function (d) { if (mulai()) lukis(d); } };
};
