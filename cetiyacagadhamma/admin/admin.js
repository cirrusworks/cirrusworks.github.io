/* =================================================================
   Cetak Poster — Cetiya Cagadhamma
   Menggambar poster di kanvas: 1080×1920 (Story/Status 9:16) atau 1080×1440 (3:4)
   ================================================================= */
(function () {
  'use strict';
  var SERIF = '"Lora", Georgia, serif', SANS = '"Plus Jakarta Sans", Arial, sans-serif', CINZEL = '"Cinzel", Georgia, serif';
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function tglPanjang(s) { if (!s) return ''; var d = new Date(s + 'T00:00:00'); if (isNaN(d)) return s; return HARI[d.getDay()] + ', ' + d.getDate() + ' ' + BULAN[d.getMonth()] + ' ' + d.getFullYear(); }

  /* ---------- bantuan gambar ---------- */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function bungkus(c, t, maks) {
    var out = [];
    String(t || '').split('\n').forEach(function (par) {
      var kata = par.split(/\s+/).filter(Boolean), kini = '';
      kata.forEach(function (w) { var k = kini ? kini + ' ' + w : w; if (c.measureText(k).width <= maks || !kini) kini = k; else { out.push(kini); kini = w; } });
      if (kini) out.push(kini);
    });
    return out;
  }
  function potong(b, n) { if (b.length <= n) return b; b = b.slice(0, n); b[n - 1] = b[n - 1].replace(/\s*\S*$/, '') + '…'; return b; }
  // cari ukuran huruf terbesar agar teks muat dalam n baris
  function pas(c, t, font, maks, n, besar, kecil) {
    var s = besar, b;
    for (; s >= kecil; s -= 2) { c.font = font(s); b = bungkus(c, t, maks); if (b.length <= n) break; }
    c.font = font(Math.max(s, kecil)); b = potong(bungkus(c, t, maks), n);
    return { s: Math.max(s, kecil), b: b };
  }
  function tulis(c, baris, x, y, lh, align) { c.textAlign = align || 'center'; baris.forEach(function (b, i) { c.fillText(b, x, y + i * lh); }); c.textAlign = 'left'; }
  function spasi(c, px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
  // posisi foto bisa diatur dari admin: img._atur = { x: -1..1 (geser kanan +), y: -1..1 (geser bawah +), z: 1..3 (perbesar) }
  function potongFoto(img, w, h, fy) {
    var a = img._atur || {}, z = Math.max(1, +a.z || 1), ax = Math.max(-1, Math.min(1, +a.x || 0)), ay = Math.max(-1, Math.min(1, +a.y || 0));
    var s = Math.max(w / img.width, h / img.height) * z, sw = w / s, sh = h / s;
    var fx = 0.5 - ax * 0.5, fyy = ay >= 0 ? fy * (1 - ay) : fy + (1 - fy) * (-ay);
    return [(img.width - sw) * fx, (img.height - sh) * fyy, sw, sh];
  }
  function cover(c, img, x, y, w, h) {
    var p = potongFoto(img, w, h, 0.35); c.drawImage(img, p[0], p[1], p[2], p[3], x, y, w, h);
  }
  function fotoBulat(c, img, cx, cy, r, cincin, tebal) {
    c.save(); c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
    c.beginPath(); c.arc(cx, cy, r + tebal, 0, 7); c.fillStyle = cincin; c.fill(); c.restore();
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, 7); c.clip(); cover(c, img, cx - r, cy - r, r * 2, r * 2); c.restore();
  }
  function fotoOval(c, img, cx, cy, w, h, cincin) {
    c.save(); c.beginPath(); c.ellipse(cx, cy, w / 2 + 10, h / 2 + 10, 0, 0, 7); c.fillStyle = cincin; c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 40; c.fill(); c.restore();
    c.save(); c.beginPath(); c.ellipse(cx, cy, w / 2, h / 2, 0, 0, 7); c.clip(); cover(c, img, cx - w / 2, cy - h / 2, w, h); c.restore();
  }
  function ikon(c, jenis, x, y, warna, sk) {
    sk = sk || 1; c.save(); c.translate(x, y); c.scale(sk, sk); c.strokeStyle = warna; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    if (jenis === 'tgl') { c.rect(0, 4, 32, 28); c.moveTo(0, 14); c.lineTo(32, 14); c.moveTo(9, 0); c.lineTo(9, 8); c.moveTo(23, 0); c.lineTo(23, 8); }
    else if (jenis === 'jam') { c.arc(16, 17, 15, 0, 7); c.moveTo(16, 9); c.lineTo(16, 17); c.lineTo(22, 21); }
    else if (jenis === 'pin') { c.moveTo(16, 33); c.bezierCurveTo(-6, 13, 1, -1, 16, 0); c.bezierCurveTo(31, -1, 38, 13, 16, 33); c.moveTo(21, 13); c.arc(16, 13, 5, 0, 7); }
    else if (jenis === 'org') { c.arc(16, 10, 8, 0, 7); c.moveTo(2, 33); c.bezierCurveTo(2, 18, 30, 18, 30, 33); }
    c.stroke(); c.restore();
  }
  function tetes(c, cx, cy, h, warna) {
    var w = h * 0.68; c.save(); c.fillStyle = warna; c.beginPath();
    c.moveTo(cx, cy - h / 2); c.bezierCurveTo(cx + w * 0.15, cy - h * 0.2, cx + w / 2, cy, cx + w / 2, cy + h * 0.18);
    c.arc(cx, cy + h * 0.18, w / 2, 0, Math.PI); c.bezierCurveTo(cx - w / 2, cy, cx - w * 0.15, cy - h * 0.2, cx, cy - h / 2); c.fill();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(cx - w * 0.2, cy + h * 0.12, w * 0.08, h * 0.13, -0.3, 0, 7); c.fill(); c.restore();
  }

  /* ---------- tema ---------- */
  var TEMA = {
    terang: { bg: '#FFFAF2', judul: '#5C2000', teks: '#2E1A0E', redup: '#7A6656', aksen: '#8E3200', emas: '#FFCB52', kaki: '#8E3200', kakiT: '#FFFFFF', kakiR: '#FFE7B0', kartu: '#FFFFFF', label: '#5E9420' },
    smb: { bg: '#F2FAFF', judul: '#1E3A8A', teks: '#1F2937', redup: '#4B5563', aksen: '#2563EB', emas: '#FDBA34', kaki: '#1E3A8A', kakiT: '#FFFFFF', kakiR: '#BFDBFE', kartu: '#FFFFFF', label: '#EC4899' },
    duka: { bg: '#1C1917', judul: '#F5F0E8', teks: '#E7E0D5', redup: '#B8AD9E', aksen: '#D6B46A', emas: '#D6B46A', kaki: '#0F0D0C', kakiT: '#E7E0D5', kakiR: '#B8AD9E', kartu: 'rgba(255,255,255,.06)', label: '#D6B46A' },
    donor: { bg: '#FFFFFF', judul: '#B91C1C', teks: '#1F1F1F', redup: '#6B6B6B', aksen: '#C8102E', emas: '#C8102E', kaki: '#B91C1C', kakiT: '#FFFFFF', kakiR: '#FECACA', kartu: '#FFF5F5', label: '#C8102E' },
  };
  function latar(c, W, H, t, nama) {
    c.fillStyle = t.bg; c.fillRect(0, 0, W, H);
    var g;
    if (nama === 'terang') {
      g = c.createRadialGradient(W - 100, 180, 20, W - 100, 180, 720); g.addColorStop(0, 'rgba(255,203,82,.7)'); g.addColorStop(1, 'rgba(255,203,82,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      g = c.createRadialGradient(40, H - 220, 10, 40, H - 220, 620); g.addColorStop(0, 'rgba(255,95,95,.16)'); g.addColorStop(1, 'rgba(255,95,95,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    } else if (nama === 'smb') {
      [['#FDBA34', 70, 260, 90], ['#EC4899', W - 60, 420, 70], ['#34D399', W - 140, H - 380, 110], ['#60A5FA', 60, H - 520, 60], ['#A78BFA', W - 260, 150, 34], ['#F87171', 220, H - 300, 28]].forEach(function (b) {
        c.globalAlpha = 0.22; c.fillStyle = b[0]; c.beginPath(); c.arc(b[1], b[2], b[3], 0, 7); c.fill(); c.globalAlpha = 1;
      });
    } else if (nama === 'duka') {
      g = c.createRadialGradient(W / 2, H * 0.38, 40, W / 2, H * 0.38, H * 0.6); g.addColorStop(0, 'rgba(214,180,106,.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(214,180,106,.55)'; c.lineWidth = 2; c.strokeRect(36, 36, W - 72, H - 72);
    } else if (nama === 'donor') {
      var dy = H > 1600 ? 72 : 0; c.fillStyle = '#C8102E'; c.beginPath(); c.moveTo(0, 0); c.lineTo(W, 0); c.lineTo(W, 190 + dy); c.bezierCurveTo(W * 0.7, 260 + dy, W * 0.35, 140 + dy, 0, 230 + dy); c.closePath(); c.fill();
      g = c.createRadialGradient(W - 80, H - 400, 10, W - 80, H - 400, 500); g.addColorStop(0, 'rgba(200,16,46,.10)'); g.addColorStop(1, 'rgba(200,16,46,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    }
  }
  function kepala(c, W, t, A, nama) {
    var terangDiAtas = nama === 'donor' || nama === 'duka';
    var lg = 92, teks = A.nama || 'Cetiya Cagadhamma';
    c.font = '700 40px ' + CINZEL; var tw = c.measureText(teks).width, total = lg + 22 + tw, x = (W - total) / 2, y = A.tinggi ? 150 : 78;
    if (A.logo) {
      if (nama === 'duka' || nama === 'donor') { c.save(); c.fillStyle = 'rgba(255,255,255,.92)'; c.beginPath(); c.arc(x + lg / 2, y + lg / 2, lg / 2 + 6, 0, 7); c.fill(); c.restore(); }
      c.drawImage(A.logo, x, y, lg, lg);
    }
    c.fillStyle = terangDiAtas ? (nama === 'duka' ? t.emas : '#FFFFFF') : t.aksen;
    c.textBaseline = 'middle'; c.fillText(teks, x + lg + 22, y + lg / 2 + 2); c.textBaseline = 'alphabetic';
    return y + lg;
  }
  function kaki(c, W, H, t, A) {
    // format Story/Status: teks kaki dinaikkan agar tidak tertutup kolom balasan
    var h = H > 1600 ? 290 : 128; c.fillStyle = t.kaki; c.fillRect(0, H - h, W, h);
    c.textAlign = 'center';
    c.fillStyle = t.kakiT; c.font = '700 30px ' + SANS; c.fillText(A.web || '', W / 2, H - h + 56);
    var k = []; if (A.ig) k.push('IG @' + A.ig); if (A.wa) k.push('WA ' + A.wa);
    c.fillStyle = t.kakiR; c.font = '500 24px ' + SANS; c.fillText(k.length ? k.join('   ·   ') : (A.slogan || ''), W / 2, H - h + 96);
    c.textAlign = 'left';
    return H - h;
  }
  // susun blok-blok vertikal agar seimbang di ruang yang tersedia
  function susun(blok, atas, bawah, gapMin, gapMaks) {
    var total = blok.reduce(function (s, b) { return s + b.h; }, 0), ruang = bawah - atas;
    var gap = Math.max(gapMin, Math.min(gapMaks, (ruang - total) / (blok.length + 1)));
    var y = atas + Math.max(0, (ruang - total - gap * (blok.length - 1)) / 2);
    blok.forEach(function (b) { b.g(y); y += b.h + gap; });
  }
  function pil(c, teks, cx, y, bg, fg, ukuran) {
    c.font = '800 ' + ukuran + 'px ' + SANS; spasi(c, 4);
    var w = c.measureText(teks).width + 56, h = ukuran + 30;
    c.fillStyle = bg; rr(c, cx - w / 2, y, w, h, h / 2); c.fill();
    c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(teks, cx + 2, y + h / 2 + 1); c.textBaseline = 'alphabetic'; c.textAlign = 'left'; spasi(c, 0);
    return h;
  }
  // kartu info (tanggal, jam, tempat, …)
  function kartuInfo(c, W, baris, t, besar) {
    var fs = besar ? 36 : 32, lh = fs + 26, pad = 40, x = 90, w = W - 180, maks = w - pad * 2 - 60;
    c.font = '700 ' + fs + 'px ' + SANS;
    var isi = baris.filter(function (b) { return b[1]; }).map(function (b) { return { i: b[0], t: potong(bungkus(c, b[1], maks), 2) }; });
    var h = pad * 2 + isi.reduce(function (s, b) { return s + b.t.length * (fs + 10) + 16; }, 0) - 16 + (isi.length - 1) * 14;
    return { h: h, g: function (y) {
      c.save(); c.fillStyle = t.kartu; c.shadowColor = 'rgba(0,0,0,.10)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, x, y, w, h, 28); c.fill(); c.restore();
      var yy = y + pad + fs - 6;
      c.font = '700 ' + fs + 'px ' + SANS;
      isi.forEach(function (b) {
        ikon(c, b.i, x + pad, yy - fs + 4, t.aksen, fs / 34);
        c.fillStyle = t.teks; b.t.forEach(function (l, i) { c.fillText(l, x + pad + 60, yy + i * (fs + 10)); });
        yy += b.t.length * (fs + 10) + 16 + 14;
      });
    } };
  }

  /* ---------- template ---------- */
  function ceramah(c, W, H, d, A, nama, kicker) {
    var t = TEMA[nama], tall = H > 1600, cx = W / 2;
    latar(c, W, H, t, nama);
    var atas = kepala(c, W, t, A, nama) + 40, bawah = kaki(c, W, H, t, A) - 40, B = [];
    B.push({ h: 64, g: function (y) { pil(c, kicker, cx, y, t.label, '#fff', 26); } });
    var J = pas(c, d.judul || 'Judul Acara', function (s) { return '700 ' + s + 'px ' + SERIF; }, W - 160, 2, tall ? 104 : 88, 58);
    B.push({ h: J.b.length * J.s * 1.12, g: function (y) { c.font = '700 ' + J.s + 'px ' + SERIF; c.fillStyle = t.judul; tulis(c, J.b, cx, y + J.s * 0.9, J.s * 1.12); } });
    if (d.tema) {
      var T = pas(c, '“' + d.tema + '”', function (s) { return 'italic 500 ' + s + 'px ' + SERIF; }, W - 220, 3, tall ? 48 : 42, 32);
      B.push({ h: 40 + T.b.length * T.s * 1.3, g: function (y) {
        c.font = '800 22px ' + SANS; spasi(c, 5); c.fillStyle = t.redup; c.textAlign = 'center'; c.fillText('TEMA', cx, y + 18); spasi(c, 0);
        c.font = 'italic 500 ' + T.s + 'px ' + SERIF; c.fillStyle = t.aksen; tulis(c, T.b, cx, y + 40 + T.s, T.s * 1.3);
      } });
    }
    if (d.foto || d.penceramah) {
      var r = d.foto ? (tall ? 175 : 125) : 0;
      B.push({ h: (r ? r * 2 + 40 : 0) + 100, g: function (y) {
        if (r) fotoBulat(c, d.foto, cx, y + r + 8, r, t.emas, 10);
        var yy = y + (r ? r * 2 + 52 : 0);
        c.textAlign = 'center'; c.font = '800 22px ' + SANS; spasi(c, 5); c.fillStyle = t.redup; c.fillText(nama === 'smb' ? 'PEMBICARA' : 'PENCERAMAH', cx, yy + 20); spasi(c, 0);
        c.fillStyle = t.teks; var N = pas(c, d.penceramah || '', function (s) { return '800 ' + s + 'px ' + SANS; }, W - 200, 1, 46, 30); c.fillText(N.b[0] || '', cx, yy + 74); c.textAlign = 'left';
      } });
    }
    B.push(kartuInfo(c, W, [['tgl', tglPanjang(d.tanggal)], ['jam', d.jam], ['pin', d.tempat || A.nama]], t, tall));
    susun(B, atas, bawah, 26, tall ? 80 : 46);
  }
  /* ---------- KEDUKAAN: 3 versi ----------
     Foto opsional. Tanpa foto, seluruh isi otomatis diperbesar dan diatur ulang
     agar memenuhi ruang (lihat tataLetak). */
  var DK = { tinta: '#263143', sub: '#3A4456', navy1: '#2A2390', navy2: '#15104F', abu1: '#A9ADB6', abu2: '#EEEFF2', coklat: '#8B3A1E', aksen: '#241C80', emas: '#C9B37E' };
  var DOA = 'Semoga segala timbunan jasa kebajikan yang telah mendiang lakukan mengondisikan kelahiran di alam bahagia dan segera merealisasi Nibbana.';
  var HARAP = 'Semoga sanak keluarga dan saudara\ndiberikan kekuatan dan keikhlasan.';
  function aman(H) { return H > 1600 ? { a: 170, b: 190 } : { a: 80, b: 80 }; }
  // coba skala dari kMaks turun sampai semua blok muat, lalu sebar rata
  function tataLetak(buat, atas, bawah, kMaks, gapMin, gapMaks) {
    var k = kMaks, B, tot;
    for (; ; k -= 0.02) {
      B = buat(k); tot = B.reduce(function (s, b) { return s + b.h; }, 0);
      if (tot + gapMin * (B.length - 1) <= bawah - atas || k <= 0.5) break;
    }
    susun(B, atas, bawah, gapMin, gapMaks);
  }
  function fotoKotak(c, img, cx, y, w, h, r, bingkai) {
    c.save(); c.shadowColor = 'rgba(21,16,79,.28)'; c.shadowBlur = 34; c.shadowOffsetY = 12; c.fillStyle = bingkai; rr(c, cx - w / 2 - 9, y - 9, w + 18, h + 18, r + 9); c.fill(); c.restore();
    c.save(); rr(c, cx - w / 2, y, w, h, r); c.clip(); cover(c, img, cx - w / 2, y, w, h); c.restore();
  }
  function satuBaris(c, t, font, maks, besar, kecil) { return pas(c, t, font, maks, 1, besar, kecil); }
  // blok isi yang dipakai ketiga versi; o = gaya per versi
  function blokDuka(c, W, d, A, k, o) {
    var cx = W / 2, B = [], foto = d.foto, lebar = W - 150, sudahNama = false;
    if (o.logo === 'full' && A.logoFull) {
      var lh = 205 * k, lw = lh * A.logoFull.width / A.logoFull.height;
      B.push({ h: lh, g: function (y) { c.drawImage(A.logoFull, cx - lw / 2, y, lw, lh); } });
    } else if (o.logo === 'ikon') {
      var r = 62 * k, fz = Math.round(23 * k);
      B.push({ h: r * 2 + 18 * k + fz, g: function (y) {
        c.save(); c.fillStyle = '#FFFFFF'; c.shadowColor = 'rgba(0,0,0,.25)'; c.shadowBlur = 20; c.beginPath(); c.arc(cx, y + r, r, 0, 7); c.fill(); c.restore();
        if (A.logo) c.drawImage(A.logo, cx - r * 0.82, y + r * 0.18, r * 1.64, r * 1.64);
        c.font = '800 ' + fz + 'px ' + CINZEL; spasi(c, 5 * k); c.fillStyle = o.cetiya; c.textAlign = 'center'; c.fillText((A.nama || 'Cetiya Cagadhamma').toUpperCase(), cx + 2, y + r * 2 + 18 * k + fz * 0.8); spasi(c, 0); c.textAlign = 'left';
      } });
    }
    if (o.judul) {
      var S = satuBaris(c, 'SABBE SANKHARA ANICCA', function (s) { return '800 ' + s + 'px ' + CINZEL; }, lebar - 21 * 0.05 * 52 * k, Math.round(52 * k), 24);
      var ls = satuBaris(c, 'Semua yang berbentuk, tidaklah kekal adanya', function (s) { return 'italic 600 ' + s + 'px ' + SERIF; }, lebar, Math.round(38 * k), 22).s;
      B.push({ h: S.s * 1.2 + 12 * k + ls * 2.6, g: function (y) {
        c.textAlign = 'center'; c.fillStyle = o.tinta; c.font = '800 ' + S.s + 'px ' + CINZEL; spasi(c, S.s * 0.05); c.fillText(S.b[0], cx, y + S.s * 0.95); spasi(c, 0);
        c.font = 'italic 600 ' + ls + 'px ' + SERIF; c.fillStyle = o.sub;
        c.fillText('Semua yang berbentuk, tidaklah kekal adanya', cx, y + S.s * 1.2 + 12 * k + ls); c.fillText('Samvegacitta atas meninggalnya', cx, y + S.s * 1.2 + 12 * k + ls * 2.3); c.textAlign = 'left';
      } });
    } else {
      var ls2 = Math.round(38 * k);
      B.push({ h: ls2 * 1.3, g: function (y) { c.textAlign = 'center'; c.font = 'italic 600 ' + ls2 + 'px ' + SERIF; c.fillStyle = o.sub; c.fillText('Samvegacitta atas meninggalnya', cx, y + ls2); c.textAlign = 'left'; } });
    }
    if (foto) {
      var pk = Math.min(1, k * k);
      if (o.foto === 'oval') { var fw = 340 * pk, fh = 420 * pk; B.push({ h: fh + 20, g: function (y) { fotoOval(c, foto, cx, y + 10 + fh / 2, fw, fh, o.cincin); } }); }
      else if (o.foto === 'kotak') {
        // foto di kiri, nama & keterangan di kanan (hemat tinggi)
        var kw = 300 * Math.min(1, k), kh = 375 * Math.min(1, k), x0 = 80, tx = x0 + kw + 18 + 46, tw = W - tx - 70;
        var nmR = d.nama || 'Nama Mendiang'; if (o.kapital) nmR = nmR.toUpperCase();
        var NR = pas(c, nmR, function (s) { return '700 ' + s + 'px ' + SERIF; }, tw, 3, Math.round(64 * k), 34);
        var KR = d.keterangan ? pas(c, d.keterangan, function (s) { return 'italic 700 ' + s + 'px ' + SERIF; }, tw, 4, Math.round(38 * k), 24) : { s: 0, b: [] };
        var th = 24 + NR.b.length * NR.s * 1.12 + (KR.b.length ? 18 + KR.b.length * KR.s * 1.3 : 0), rh = Math.max(kh + 18, th);
        B.push({ h: rh, g: function (y) {
          fotoKotak(c, foto, x0 + 9 + kw / 2, y + (rh - kh) / 2, kw, kh, 22, o.cincin);
          var yy = y + (rh - th) / 2; c.fillStyle = o.cincin; c.fillRect(tx, yy, 90, 5); yy += 24;
          c.font = '700 ' + NR.s + 'px ' + SERIF; c.fillStyle = o.nama; tulis(c, NR.b, tx, yy + NR.s * 0.9, NR.s * 1.12, 'left'); yy += NR.b.length * NR.s * 1.12;
          if (KR.b.length) { c.font = 'italic 700 ' + KR.s + 'px ' + SERIF; c.fillStyle = o.ket; tulis(c, KR.b, tx, yy + 18 + KR.s * 0.95, KR.s * 1.3, 'left'); }
        } });
        var sudahNama = true;
      }
      else { var fr = 190 * pk; B.push({ h: fr * 2 + 24, g: function (y) { fotoBulat(c, foto, cx, y + 12 + fr, fr, o.cincin, 9); } }); }
    }
    if (!sudahNama) {
    var nm = d.nama || 'Nama Mendiang'; if (o.kapital) nm = nm.toUpperCase();
    var nf = function (s) { return '700 ' + s + 'px ' + SERIF; }, nb = Math.round((foto ? 78 : 100) * k);
    var N = pas(c, nm, nf, W - 130, 1, nb, Math.round(nb * 0.68));
    if (N.b.length > 1 || /…$/.test(N.b[0])) N = pas(c, nm, nf, W - 130, foto ? 2 : 3, nb, 38);
    B.push({ h: N.b.length * N.s * 1.12, g: function (y) { c.font = '700 ' + N.s + 'px ' + SERIF; c.fillStyle = o.nama; tulis(c, N.b, cx, y + N.s * 0.9, N.s * 1.12); } });
    if (d.keterangan) {
      var K = pas(c, d.keterangan, function (s) { return 'italic 700 ' + s + 'px ' + SERIF; }, W - 160, 3, Math.round(42 * k), 24);
      B.push({ h: K.b.length * K.s * 1.3, g: function (y) { c.font = 'italic 700 ' + K.s + 'px ' + SERIF; c.fillStyle = o.ket; tulis(c, K.b, cx, y + K.s * 0.95, K.s * 1.3); } });
    }
    }
    if (A.bunga) {
      var bw = Math.min(W - 180, 760 * (foto ? Math.min(1, k * k) : k)), bh = bw * A.bunga.height / A.bunga.width;
      B.push({ h: bh, g: function (y) { c.drawImage(A.bunga, cx - bw / 2, y, bw, bh); } });
    }
    var dz = Math.round(40 * k); c.font = 'italic 700 ' + dz + 'px ' + SERIF; var DL = bungkus(c, DOA, W - 140);
    B.push({ h: DL.length * dz * 1.38, g: function (y) { c.font = 'italic 700 ' + dz + 'px ' + SERIF; c.fillStyle = o.tinta; tulis(c, DL, cx, y + dz * 0.95, dz * 1.38); } });
    var hz = Math.round(34 * k); c.font = '600 ' + hz + 'px ' + SERIF; var HL = bungkus(c, HARAP, W - 140);
    B.push({ h: HL.length * hz * 1.38, g: function (y) { c.font = '600 ' + hz + 'px ' + SERIF; c.fillStyle = o.sub; tulis(c, HL, cx, y + hz * 0.95, hz * 1.38); } });
    if (o.penutup !== false) {
      var pz = Math.round(31 * k);
      B.push({ h: pz * 1.2, g: function (y) { c.font = '800 ' + pz + 'px ' + CINZEL; spasi(c, pz * 0.06); c.fillStyle = o.penutup; c.textAlign = 'center'; c.fillText('Sabbe Satta Bhavantu Sukhitatta', cx, y + pz * 0.95); spasi(c, 0); c.textAlign = 'left'; } });
    }
    return B;
  }
  function segitiga(c, pts, g) { c.fillStyle = g; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function grad(c, x0, x1, a, b) { var g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, a); g.addColorStop(1, b); return g; }

  // Versi 1 · Klasik: putih, aksen pita miring biru & abu di empat pojok
  function duka1(c, W, H, d, A) {
    var s = H / 1920, z = aman(H);
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
    segitiga(c, [0, 0, 640, 0, 0, 100 * s], grad(c, 0, 640, DK.abu1, DK.abu2));
    segitiga(c, [W - 720, 0, W, 0, W, 130 * s], grad(c, W - 720, W, DK.navy1, DK.navy2));
    segitiga(c, [0, H - 130 * s, 720, H, 0, H], grad(c, 0, 720, DK.navy2, DK.navy1));
    segitiga(c, [W, H - 100 * s, W, H, W - 640, H], grad(c, W - 640, W, DK.abu2, DK.abu1));
    var o = { logo: 'full', judul: true, foto: 'oval', cincin: DK.navy1, kapital: true, tinta: DK.tinta, sub: DK.sub, nama: DK.tinta, ket: DK.tinta, penutup: DK.tinta };
    tataLetak(function (k) { return blokDuka(c, W, d, A, k, o); }, Math.max(z.a, 150 * s), H - Math.max(z.b, 160 * s), d.foto ? 1 : 1.3, 18, H > 1600 ? 80 : 50);
  }
  // Versi 2 · Pita Navy: kepala biru tua bersudut miring, kaki biru berisi salam penutup
  function duka2(c, W, H, d, A) {
    var z = aman(H), tall = H > 1600, cx = W / 2;
    c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, W, H);
    var top = tall ? 150 : 40, f = tall ? 1 : 0.8, hB = top + (tall ? 380 : 290);
    segitiga(c, [0, 0, W, 0, W, hB - 40, 0, hB + 40], grad(c, 0, W, DK.navy1, DK.navy2));
    segitiga(c, [0, hB + 40, W, hB - 40, W, hB - 22, 0, hB + 58], grad(c, 0, W, DK.abu2, DK.abu1));
    var r = 60 * f; c.save(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(cx, top + r, r, 0, 7); c.fill(); c.restore();
    if (A.logo) c.drawImage(A.logo, cx - r * 0.82, top + r * 0.18, r * 1.64, r * 1.64);
    c.textAlign = 'center'; c.font = '800 22px ' + CINZEL; spasi(c, 5); c.fillStyle = '#FFFFFF'; c.fillText((A.nama || 'Cetiya Cagadhamma').toUpperCase(), cx + 2, top + r * 2 + 40 * f); spasi(c, 0);
    var S = satuBaris(c, 'SABBE SANKHARA ANICCA', function (x) { return '800 ' + x + 'px ' + CINZEL; }, W - 200, 50, 24);
    var T2 = satuBaris(c, 'Semua yang berbentuk, tidaklah kekal adanya', function (x) { return 'italic 600 ' + x + 'px ' + SERIF; }, W - 150, 36, 22);
    c.font = '800 ' + S.s + 'px ' + CINZEL; spasi(c, S.s * 0.05); c.fillText(S.b[0], cx, top + r * 2 + 112 * f); spasi(c, 0);
    c.font = 'italic 600 ' + T2.s + 'px ' + SERIF; c.fillStyle = '#D9DCF0'; c.fillText('Semua yang berbentuk, tidaklah kekal adanya', cx, top + r * 2 + 166 * f); c.textAlign = 'left';
    var hF = tall ? 300 : 130;
    segitiga(c, [0, H - hF + 46, W, H - hF, W, H, 0, H], grad(c, 0, W, DK.navy2, DK.navy1));
    c.textAlign = 'center'; c.font = '800 31px ' + CINZEL; spasi(c, 2); c.fillStyle = '#FFFFFF'; c.fillText('Sabbe Satta Bhavantu Sukhitatta', cx, H - hF + (tall ? 130 : 100)); spasi(c, 0); c.textAlign = 'left';
    var o = { logo: null, judul: false, foto: 'kotak', cincin: DK.navy1, kapital: true, tinta: DK.tinta, sub: DK.sub, nama: DK.tinta, ket: DK.aksen, penutup: false };
    tataLetak(function (k) { return blokDuka(c, W, d, A, k, o); }, hB + (tall ? 90 : 70), H - hF - 24, d.foto ? 1 : 1.3, 16, tall ? 70 : 40);
  }
  // Versi 3 · Malam Teduh: latar biru malam, bingkai garis emas lembut
  function duka3(c, W, H, d, A) {
    var z = aman(H);
    var g = c.createRadialGradient(W / 2, H * 0.4, 60, W / 2, H * 0.45, H * 0.75); g.addColorStop(0, '#24206A'); g.addColorStop(1, '#0C0A2C'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(201,179,126,.75)'; c.lineWidth = 2; c.strokeRect(40, 40, W - 80, H - 80);
    c.strokeStyle = 'rgba(201,179,126,.35)'; c.lineWidth = 1.5; c.strokeRect(54, 54, W - 108, H - 108);
    var o = { logo: 'ikon', cetiya: DK.emas, judul: true, foto: 'bulat', cincin: DK.emas, kapital: false, tinta: '#FFFFFF', sub: '#C9CCE8', nama: '#FFFFFF', ket: DK.emas, penutup: DK.emas };
    tataLetak(function (k) { return blokDuka(c, W, d, A, k, o); }, Math.max(z.a, 110), H - Math.max(z.b, 110), d.foto ? 1 : 1.3, 18, H > 1600 ? 80 : 50);
  }
  function duka(c, W, H, d, A) { [duka1, duka2, duka3][Math.min(2, Math.max(0, (+d.versi || 1) - 1))](c, W, H, d, A); }

  /* ---------- DONOR DARAH: template asli, hanya teks isian yang diganti ---------- */
  var HARI_D = HARI, BULAN_D = BULAN;
  function tglDonor(s) { if (!s) return null; var t = new Date(s + 'T00:00:00'); if (isNaN(t)) return null; return { hari: HARI_D[t.getDay()], tgl: String(t.getDate()).padStart(2, '0') + ' ' + BULAN_D[t.getMonth()] + ' ' + t.getFullYear() }; }
  var KONTAK_AWAL = [['Hera', '0882-8964-8536'], ['Nicky', '0812-8832-0531'], ['Aldi', '0877-8078-8924']];
  function teksMuat(c, t, berat, besar, kecil, maks, keluarga) { var s = besar; for (; s > kecil; s -= 0.5) { c.font = berat + ' ' + s + 'px ' + keluarga; if (c.measureText(t).width <= maks) break; } c.font = berat + ' ' + s + 'px ' + keluarga; }
  function donor(c, W, H, d, A) {
    var bg = A.donorBg, oy = 0;
    if (H !== 1350) {
      // Story 9:16: poster utuh di tengah, latar diperluas dari poster yang diburamkan
      c.fillStyle = '#F3E9E9'; c.fillRect(0, 0, W, H);
      if (bg) { c.save(); if ('filter' in c) c.filter = 'blur(28px)'; c.drawImage(bg, -80, -80, W + 160, H + 160); c.restore(); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(0, 0, W, H); }
      oy = Math.round((H - 1350) / 2);
    }
    if (bg) c.drawImage(bg, 0, oy, 1080, 1350);
    var JK = '"Plus Jakarta Sans", Arial, sans-serif', RC = '"Roboto Condensed", "Arial Narrow", Arial, sans-serif';
    var T = tglDonor(d.tanggal);
    c.fillStyle = '#D8161F'; c.textAlign = 'left';
    var isi = [[T ? T.hari + ', ' + T.tgl : '', 769], [d.jam || '', 862], [d.tempat || '', 948]];
    isi.forEach(function (r) { if (!r[0]) return; teksMuat(c, r[0], '700', 30.5, 20, 352, JK); spasi(c, -0.3); c.fillText(r[0], 660, oy + r[1]); spasi(c, 0); });
    var K = (A.kontak && A.kontak.length ? A.kontak : KONTAK_AWAL).slice(0, 3), kol = [[137, 190], [358, 182], [567, 182]];
    c.fillStyle = '#1E1E1E'; c.textAlign = 'center';
    K.forEach(function (p, i) {
      if (!p) return; var x = kol[i][0], m = kol[i][1];
      if (p[0]) { teksMuat(c, p[0], '500', 25, 16, m, RC); c.fillText(p[0], x, oy + 1240); }
      if (p[1]) { teksMuat(c, p[1], '500', 26.5, 16, m, RC); c.fillText(p[1], x, oy + 1267); }
    });
    c.textAlign = 'left';
  }
  function bazar(c, W, H, d, A) {
    var t = TEMA.smb, tall = H > 1600, cx = W / 2;
    latar(c, W, H, t, 'smb');
    var atas = kepala(c, W, t, A, 'smb') + 40, bawah = kaki(c, W, H, t, A) - 40, B = [];
    B.push({ h: 64, g: function (y) { pil(c, 'SEKOLAH MINGGU BUDDHA', cx, y, t.label, '#fff', 24); } });
    B.push({ h: tall ? 300 : 240, g: function (y) {
      var s = tall ? 150 : 124; c.textAlign = 'center'; c.font = '800 ' + s + 'px ' + SANS;
      var g = c.createLinearGradient(cx - 300, 0, cx + 300, 0); g.addColorStop(0, '#2563EB'); g.addColorStop(0.5, '#EC4899'); g.addColorStop(1, '#F59E0B');
      c.fillStyle = g; c.fillText('BAZAR', cx, y + s * 0.88); c.fillStyle = t.judul; c.font = '800 ' + Math.round(s * 0.62) + 'px ' + SANS; spasi(c, 12); c.fillText('SMB', cx + 6, y + s * 0.88 + s * 0.78); spasi(c, 0); c.textAlign = 'left';
    } });
    B.push({ h: 56, g: function (y) { c.textAlign = 'center'; c.font = 'italic 500 38px ' + SERIF; c.fillStyle = t.teks; c.fillText('Belanja, berbagi, dan bergembira bersama!', cx, y + 40); c.textAlign = 'left'; } });
    B.push({ h: 130, g: function (y) {
      var tx = tglPanjang(d.tanggal) || 'Tanggal'; c.font = '800 44px ' + SANS; var w = Math.min(W - 160, c.measureText(tx).width + 140);
      c.save(); c.shadowColor = 'rgba(30,58,138,.25)'; c.shadowBlur = 30; c.shadowOffsetY = 10; c.fillStyle = '#1E3A8A'; rr(c, cx - w / 2, y + 10, w, 110, 55); c.fill(); c.restore();
      ikon(c, 'tgl', cx - w / 2 + 44, y + 47, '#FDBA34', 1.1); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(tx, cx + 26, y + 80); c.textAlign = 'left';
    } });
    var cat = 'Wajib membawa alat makan (botol, kotak makan, dan sendok), serta Absensi untuk penukaran kupon';
    c.font = '700 34px ' + SANS; var L = bungkus(c, cat, W - 300);
    B.push({ h: 80 + L.length * 48 + 40, g: function (y) {
      var h = 80 + L.length * 48 + 40, x = 90, w = W - 180;
      c.save(); c.fillStyle = '#FFF7E0'; c.strokeStyle = '#FDBA34'; c.lineWidth = 4; c.setLineDash([14, 10]); rr(c, x, y, w, h, 30); c.fill(); c.stroke(); c.restore();
      c.textAlign = 'center'; c.font = '800 24px ' + SANS; spasi(c, 5); c.fillStyle = '#B45309'; c.fillText('PENTING', cx, y + 58); spasi(c, 0);
      c.font = '700 34px ' + SANS; c.fillStyle = '#1F2937'; tulis(c, L, cx, y + 110, 48);
    } });
    susun(B, atas, bawah, 24, tall ? 80 : 40);
  }

  var JENIS = {
    kebaktian: { nama: 'Puja Bakti & Kegiatan', f: function (c, W, H, d, A) { PosterPuja.gambar(c, W, H, d, { bg: A.pujaBg, logo: A.logo, nama: A.nama, slogan: A.slogan }); } },
    duka: { nama: 'Kedukaan', f: duka },
    donor: { nama: 'Donor Darah', f: donor },
    bazar: { nama: 'Bazar SMB', f: bazar },
    smb: { nama: 'Kegiatan SMB', f: function (c, W, H, d, A) { ceramah(c, W, H, d, A, 'smb', 'SEKOLAH MINGGU BUDDHA'); } },
  };

  function render(jenis, d, rasio, A) {
    var W = 1080, H = rasio === '3:4' ? 1440 : rasio === '4:5' ? 1350 : 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); A.tinggi = H > 1600; JENIS[jenis].f(c, W, H, d, A); return cv;
  }

  /* ---------- caption ---------- */
  function caption(jenis, d, A) {
    var nm = A.nama || 'Cetiya Cagadhamma', tg = tglPanjang(d.tanggal), tempat = d.tempat || nm, web = A.web ? '\n🌐 ' + A.web : '';
    var ig = A.ig ? '@' + A.ig : nm, s = [];
    if (jenis === 'kebaktian') {
      return PosterPuja.caption(d, A);
    } else if (jenis === 'smb') {
      var smb = jenis === 'smb';
      s.push('🙏 Namo Buddhaya, ' + (smb ? 'adik-adik dan orang tua' : 'Saudara se-Dhamma') + '!', '');
      s.push(smb ? 'Yuk ikut ' + (d.judul || 'kegiatan Sekolah Minggu Buddha') + ' di ' + nm + '! 🌈' : 'Mari hadir dalam ' + (d.judul || 'Kebaktian Umum') + ' di ' + nm + '.');
      s.push('');
      if (d.tema) s.push('📖 Tema: “' + d.tema + '”');
      if (tg) s.push('🗓️ ' + tg);
      if (d.jam) s.push('⏰ ' + d.jam);
      if (d.penceramah) s.push((smb ? '🎤 Pembicara: ' : '🎙️ Penceramah: ') + d.penceramah);
      s.push('📍 ' + tempat, '');
      s.push(smb ? 'Ajak teman-temanmu juga, ya! Belajar Dhamma itu menyenangkan. 😊' : 'Ajak keluarga dan sahabat untuk bersama-sama mendengarkan Dhamma dan menanam kebajikan.');
      s.push('', 'Sabbe sattā bhavantu sukhitattā 🪷' + web, '', '#CetiyaCagadhamma ' + (smb ? '#SekolahMingguBuddha #SMB' : '#PujaBakti #Dhammadesana') + ' #Buddhis');
    } else if (jenis === 'duka') {
      s.push('🕯️ Berita Duka Cita', '', 'Sabbe Sankhara Anicca', 'Semua yang berbentuk, tidaklah kekal adanya.', '', 'Samvegacitta atas meninggalnya:', '', (d.nama || '[Nama Mendiang]'));
      if (d.keterangan) s.push(d.keterangan);
      s.push('', 'Semoga segala timbunan jasa kebajikan yang telah mendiang lakukan mengondisikan kelahiran di alam bahagia dan segera merealisasi Nibbana.', '', 'Semoga sanak keluarga dan saudara diberikan kekuatan dan keikhlasan.', '', 'Sabbe Satta Bhavantu Sukhitatta 🙏', '', '#CetiyaCagadhamma #TurutBerdukaCita');
    } else if (jenis === 'donor') {
      var T = tglDonor(d.tanggal) || { hari: '[Hari]', tgl: '[Tanggal]' };
      var KK = (A.kontak && A.kontak.length ? A.kontak : KONTAK_AWAL).filter(function (p) { return p && (p[0] || p[1]); });
      s.push('🩸YUK DONOR DARAH🩸', 'Jangan lewatkan kesempatan berharga. Kegiatan donor darah ini didukung oleh PMI Kabupaten Tangerang. Siapkan dirimu dan unduh aplikasi SiDoni untuk pendaftaran. Kegiatan donor darah dilaksanakan pada:', '');
      s.push('Hari          : ' + T.hari, 'Tanggal    : ' + T.tgl, 'Pukul       : ' + (d.jam || '[Jam]'), 'Tempat    : ' + (d.tempat || nm));
      if (A.maps) s.push(A.maps);
      s.push('', 'Kami mengajak Bapak, Ibu serta saudara/i untuk ikut serta dalam kegiatan Donor Darah untuk membantu saudara-saudari kita yang membutuhkan pertolongan. ', '', 'Donor darah bermanfaat menjaga kesehatan jantung, meningkatkan produksi sel darah merah, dan manfaat baik lainnya bagi tubuh. Jangan lewatkan kesempatan ini ya! 😇', '', 'Informasi kegiatan Donor Darah dapat menghubungi :');
      KK.forEach(function (p) { s.push('📞' + [p[0], p[1]].filter(Boolean).join(' ')); });
      s.push('', 'Mettācittena,', 'Cetiya Caga Dhamma & panitia');
    } else if (jenis === 'bazar') {
      s.push('🎪 BAZAR SMB ' + nm + '! 🎉', '', 'Belanja, berbagi, dan bergembira bersama adik-adik Sekolah Minggu Buddha!', '');
      if (tg) s.push('🗓️ ' + tg);
      s.push('📍 ' + nm, '', '⚠️ Wajib membawa alat makan (botol, kotak makan, dan sendok), serta Absensi untuk penukaran kupon.', '', 'Sampai jumpa di bazar! 😊' + web, '', '#CetiyaCagadhamma #BazarSMB #SekolahMingguBuddha');
    }
    return s.join('\n');
  }

  window.Poster = { JENIS: JENIS, render: render, caption: caption, tglPanjang: tglPanjang };
})();
(function () {
'use strict';
var API = (window.CETIYA || {}).api || '';
var TK = 'cetiya_admin_token';
var S = null, TAB = 'profil', FDANA = 'semua';
var $ = function (s, r) { return (r || document).querySelector(s); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function rp(n) { return 'Rp ' + Math.round(+n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
function tg(s) { if (!s) return '–'; var p = String(s).split('-'); return +p[2] + ' ' + (BLN[+p[1] - 1] || '') + ' ' + esc(p[0]); }
function hariIni() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function gambar(id, w) { return id ? (/^[\w-]{25,}$/.test(id) ? 'https://drive.google.com/thumbnail?id=' + id + '&sz=w' + (w || 300) : '../' + id) : ''; }
function toast(m, err) { var t = $('#toast'); t.textContent = m; t.className = 'toast on' + (err ? ' err' : ''); clearTimeout(toast._t); toast._t = setTimeout(function () { t.className = 'toast'; }, err ? 4200 : 2600); }
function sibuk(on) { var el = $('.muat-penuh'); if (on && !el) { el = document.createElement('div'); el.className = 'muat-penuh'; el.innerHTML = '<div class="memuat"><span class="spin"></span>Menyimpan …</div>'; document.body.appendChild(el); } else if (!on && el) el.remove(); }

function api(name, args) {
  if (!API) return Promise.reject(new Error('Alamat API belum diisi di data.js (api: ...).'));
  return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: name, args: args || {}, token: Sesi.ambil(TK) }) })
    .then(function (r) { return r.json(); }, function () { throw new Error('Tidak dapat terhubung. Periksa koneksi internet.'); })
    .then(function (j) {
      if (!j.ok) { if (j.error === 'SESI_HABIS') { keluar(true); throw new Error('Sesi berakhir, silakan masuk lagi.'); } throw new Error(j.error || 'Gagal.'); }
      return JSON.parse(j.data);
    });
}
function perbarui(d) { S = d; try { sessionStorage.removeItem('cetiya_publik'); } catch (e) { } tampil(); }
function kirim(name, args, ok) {
  sibuk(true);
  return api(name, args).then(function (d) { sibuk(false); perbarui(d); toast(ok || 'Tersimpan.'); return d; }, function (e) { sibuk(false); toast(e.message, true); throw e; });
}

/* ---------- login ---------- */
$('#fLogin').addEventListener('submit', function (e) {
  e.preventDefault(); var b = $('#bLogin'); b.disabled = true; b.textContent = 'Memeriksa …'; $('#lMsg').textContent = '';
  api('login', { id: $('#lId').value, pass: $('#lPw').value }).then(function (r) {
    Sesi.simpan(TK, r.token); $('#lPw').value = ''; masuk();
  }).catch(function (er) { $('#lMsg').textContent = er.message; }).then(function () { b.disabled = false; b.textContent = 'Masuk'; });
});
function masuk() {
  $('#vLogin').classList.add('hidden'); $('#vApp').classList.remove('hidden');
  $('#panel').innerHTML = '<div class="memuat"><span class="spin"></span>Memuat data …</div>';
  api('semua').then(function (d) { S = d; tampil(); }).catch(function (e) { $('#panel').innerHTML = '<p class="pesan">' + esc(e.message) + '</p>'; });
}
function keluar(diam) {
  var t = Sesi.ambil(TK); Sesi.hapus(TK); S = null;
  $('#panel').innerHTML = '';
  $('#vApp').classList.add('hidden'); $('#vLogin').classList.remove('hidden');
  if (t && diam) Sesi.keluar([TK]);
  else if (t) Sesi.keluar([TK], fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: 'keluar', token: t }) }));
}
$('#bKeluar').addEventListener('click', function () { keluar(false); });
$('#tabs').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  TAB = b.getAttribute('data-t'); document.querySelectorAll('#tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
  tampil(); window.scrollTo({ top: 0 });
});

/* ---------- editor daftar pasangan ---------- */
function pasang(id, rows, kolom, ph) {
  var tiga = kolom === 3;
  var baris = function (r) { r = r || []; var h = '<div class="r' + (tiga ? ' tiga' : '') + '">'; for (var i = 0; i < kolom; i++) h += '<input value="' + esc(r[i] || '') + '" placeholder="' + esc(ph[i]) + '">'; return h + '<button type="button" class="x" aria-label="Hapus baris">✕</button></div>'; };
  return '<div class="pasang" id="' + id + '" data-k="' + kolom + '" data-ph="' + esc(JSON.stringify(ph)) + '">' + (rows || []).map(baris).join('') + '</div><button type="button" class="tambah" data-tambah="' + id + '">+ Tambah baris</button>';
}
function ambilPasang(id) { return [].map.call(document.querySelectorAll('#' + id + ' .r'), function (r) { return [].map.call(r.querySelectorAll('input'), function (i) { return i.value.trim(); }); }).filter(function (r) { return r.some(Boolean); }); }
document.addEventListener('click', function (e) {
  var x = e.target.closest('.pasang .x'); if (x) { var dk = x.closest('#pKontak'); x.parentNode.remove(); if (dk) gambarPoster(false); return; }
  var t = e.target.closest('[data-tambah]'); if (!t) return;
  var p = $('#' + t.getAttribute('data-tambah')), k = +p.getAttribute('data-k'), ph = JSON.parse(p.getAttribute('data-ph'));
  var d = document.createElement('div'); d.className = 'r' + (k === 3 ? ' tiga' : '');
  d.innerHTML = ph.map(function (h) { return '<input placeholder="' + esc(h) + '">'; }).join('') + '<button type="button" class="x" aria-label="Hapus baris">✕</button>';
  p.appendChild(d); d.querySelector('input').focus();
});
function fld(id, label, val, opt) {
  opt = opt || {};
  var inp = opt.area ? '<textarea id="' + id + '" rows="' + (opt.rows || 4) + '"' + (opt.ph ? ' placeholder="' + esc(opt.ph) + '"' : '') + '>' + esc(val) + '</textarea>'
    : '<input id="' + id + '" type="' + (opt.type || 'text') + '" value="' + esc(val) + '"' + (opt.ph ? ' placeholder="' + esc(opt.ph) + '"' : '') + '>';
  return '<div class="fld"><label for="' + id + '">' + label + '</label>' + inp + (opt.hint ? '<small>' + opt.hint + '</small>' : '') + '</div>';
}
var v = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
var paragraf = function (s) { return String(s).split(/\n\s*\n/).map(function (x) { return x.replace(/\s*\n\s*/g, ' ').trim(); }).filter(Boolean); };

/* ---------- tampilan tiap tab ---------- */
function tampil() {
  if (!S) return;
  var P = $('#panel'), K = S.konten || {};
  if (TAB === 'profil') {
    P.innerHTML =
      '<section class="kartu"><h2>Identitas &amp; Kontak</h2><div class="g2">' + fld('kNama', 'Nama cetiya', K.nama) + fld('kSlogan', 'Slogan', K.slogan) + '</div>' +
      fld('kAlamat', 'Alamat', K.alamat, { area: 1, rows: 2 }) + fld('kMaps', 'Link Google Maps', K.linkMaps, { ph: 'https://maps.app.goo.gl/...' }) +
      '<div class="g3">' + fld('kWa', 'Nomor WhatsApp', K.whatsapp, { ph: '628xxxxxxxxxx', hint: 'Diawali 62, tanpa spasi' }) + fld('kIg', 'Instagram', K.instagram, { ph: 'tanpa @' }) + fld('kEmail', 'Email', K.email, { type: 'email' }) + '</div>' +
      fld('kSambut', 'Kalimat sambutan di Beranda', K.sambutan, { area: 1, rows: 3 }) +
      '<div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="identitas">Simpan</button></div></section>' +
      '<section class="kartu"><h2>Profil</h2>' + fld('kProfil', 'Tentang kami', (K.profil || []).join('\n\n'), { area: 1, rows: 7, hint: 'Pisahkan paragraf dengan satu baris kosong.' }) +
      '<div class="fld"><label>Info singkat</label>' + pasang('pInfo', K.infoSingkat, 2, ['Label, mis. Berdiri', 'Isi, mis. 2010']) + '</div>' +
      '<div class="fld"><label>Jadwal kegiatan rutin</label>' + pasang('pJadwal', K.jadwal, 2, ['Kegiatan', 'Hari & jam']) + '</div>' +
      '<div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="profil">Simpan</button></div></section>' +
      '<section class="kartu"><h2>Visi &amp; Misi</h2>' + fld('kVisi', 'Visi', K.visi, { area: 1, rows: 3 }) +
      fld('kMisi', 'Misi', (K.misi || []).join('\n'), { area: 1, rows: 5, hint: 'Satu misi per baris.' }) +
      '<div class="fld"><label>Nilai yang dijaga</label>' + pasang('pNilai', K.nilai, 2, ['Istilah, mis. Sīla', 'Arti, mis. Kemoralan']) + '</div>' +
      '<div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="visi">Simpan</button></div></section>' +
      '<section class="kartu"><h2>Donasi</h2><div class="fld"><label>Rekening</label>' + pasang('pRek', (K.rekening || []).map(function (r) { return [r.bank, r.nomor, r.atasNama]; }), 3, ['Nama bank', 'Nomor rekening', 'Atas nama']) + '</div>' +
      '<div class="fld"><label>Dana digunakan untuk</label>' + pasang('pTujuan', K.tujuanDonasi, 2, ['Keperluan', 'Penjelasan singkat']) + '</div>' +
      '<div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="donasi">Simpan</button></div></section>';
  }
  else if (TAB === 'struktur') {
    var tk = {}; (S.struktur || []).forEach(function (s) { (tk[s.tingkat] = tk[s.tingkat] || []).push(s); });
    P.innerHTML = '<section class="kartu"><h2>Periode Kepengurusan</h2><div class="g2">' + fld('kPeriode', 'Periode', K.periode, { ph: '2025–2028' }) + '</div><div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="periode">Simpan</button></div></section>' +
      '<section class="kartu"><h2>Pengurus <button class="btn btn-1 kecil" type="button" data-baru="STRUKTUR">+ Tambah Pengurus</button></h2>' +
      (Object.keys(tk).length ? Object.keys(tk).sort(function (a, b) { return a - b; }).map(function (k) {
        return '<div class="tk-judul">Tingkat ' + esc(k) + '</div><div class="daftar-data">' + tk[k].map(function (s) {
          return '<div class="dd">' + (s.foto ? '<img class="th" src="' + esc(gambar(s.foto, 160)) + '" alt="">' : '<span class="th">' + esc((String(s.nama).replace(/[\[\]]/g, '')[0] || '?').toUpperCase()) + '</span>') +
            '<div class="tx"><b>' + esc(s.nama) + '</b><small>' + esc(s.jabatan) + ' · urutan ' + esc(s.urut) + '</small></div><div class="ak"><button type="button" data-ubah="STRUKTUR" data-id="' + esc(s.id) + '">Ubah</button><button type="button" class="h" data-hapus="STRUKTUR" data-id="' + esc(s.id) + '">Hapus</button></div></div>';
        }).join('') + '</div>';
      }).join('') : '<p class="kosong-k">Belum ada pengurus.</p>') + '</section>';
  }
  else if (TAB === 'artikel') {
    P.innerHTML = '<section class="kartu"><h2>Artikel <button class="btn btn-1 kecil" type="button" data-baru="ARTIKEL">+ Tulis Artikel</button></h2><div class="daftar-data">' +
      ((S.artikel || []).length ? S.artikel.map(function (a) {
        var yt = (String(a.youtube || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/) || [])[1];
        var th = a.sampul ? gambar(a.sampul, 160) : (yt ? 'https://i.ytimg.com/vi/' + yt + '/default.jpg' : '');
        return '<div class="dd">' + (th ? '<img class="th" src="' + esc(th) + '" alt="">' : '<span class="th">A</span>') + '<div class="tx"><b>' + esc(a.judul) + (a.tampil === 'Tidak' ? '<span class="tag s">Disembunyikan</span>' : '') + (yt ? '<span class="tag m">Video</span>' : '') + '</b><small>' + tg(a.tanggal) + ' · ' + esc(a.kategori || 'Artikel') + (a.penulis ? ' · ' + esc(a.penulis) : '') + '</small></div>' +
          '<div class="ak"><button type="button" data-ubah="ARTIKEL" data-id="' + esc(a.id) + '">Ubah</button><button type="button" class="h" data-hapus="ARTIKEL" data-id="' + esc(a.id) + '">Hapus</button></div></div>';
      }).join('') : '<p class="kosong-k">Belum ada artikel. Klik "Tulis Artikel" untuk memulai.</p>') + '</div></section>';
  }
  else if (TAB === 'agenda') {
    var now = hariIni(), A = S.agenda || [], dt = A.filter(function (a) { return a.tanggal >= now; }), lw = A.filter(function (a) { return a.tanggal < now; }).reverse();
    var row = function (a) { return '<div class="dd">' + (a.foto ? '<img class="th" src="' + esc(gambar(a.foto, 160)) + '" alt="">' : '<span class="th" style="font-size:13px;text-align:center;line-height:1.1">' + esc(tg(a.tanggal).split(' ').slice(0, 2).join('\n')) + '</span>') + '<div class="tx"><b>' + esc(a.judul) + '</b><small>' + tg(a.tanggal) + (a.jam ? ' · ' + esc(a.jam) : '') + (a.penceramah ? ' · ' + esc(a.penceramah) : '') + (a.tempat ? ' · ' + esc(a.tempat) : '') + '</small></div><div class="ak"><button type="button" data-ubah="AGENDA" data-id="' + esc(a.id) + '">Ubah</button><button type="button" class="h" data-hapus="AGENDA" data-id="' + esc(a.id) + '">Hapus</button></div></div>'; };
    P.innerHTML = '<section class="kartu"><h2>Agenda Mendatang <button class="btn btn-1 kecil" type="button" data-baru="AGENDA">+ Tambah Agenda</button></h2><div class="daftar-data">' + (dt.length ? dt.map(row).join('') : '<p class="kosong-k">Belum ada agenda mendatang.</p>') + '</div></section>' +
      (lw.length ? '<section class="kartu"><h2>Agenda yang Sudah Lewat</h2><p class="kosong-k" style="padding-top:0">Tidak tampil di website. Boleh dihapus.</p><div class="daftar-data">' + lw.map(row).join('') + '</div></section>' : '');
  }
  else if (TAB === 'poster') { if (window.Poster) tampilPoster(P, K); else P.innerHTML = '<p class="pesan">Fitur poster gagal dimuat. Muat ulang halaman (Ctrl+F5).</p>'; }
  else if (TAB === 'dana') {
    var D = S.dana || [], mulai = K.danaMulai || '', selesai = K.danaSelesai || '';
    var per = D.filter(function (x) { return (!mulai || x.tanggal >= mulai) && (!selesai || x.tanggal <= selesai); });
    var jm = function (a, j) { return a.filter(function (x) { return x.jenis === j; }).reduce(function (s, x) { return s + (+x.nominal || 0); }, 0); };
    var tin = jm(per, 'Masuk'), tout = jm(per, 'Keluar');
    var tampilD = D.slice().reverse().filter(function (x) { return FDANA === 'semua' || x.jenis === FDANA; });
    P.innerHTML = '<div class="ring"><div class="in"><small>Dana Masuk (periode)</small><b>' + rp(tin) + '</b></div><div class="out"><small>Dana Keluar (periode)</small><b>' + rp(tout) + '</b></div><div class="sal"><small>Sisa Dana</small><b>' + rp(tin - tout) + '</b></div></div>' +
      '<section class="kartu"><h2>Keterangan Laporan</h2><p class="kosong-k" style="padding-top:0">Tampil di website: "Total dana terkumpul periode … untuk keperluan …".</p><div class="g2">' +
      fld('kDPer', 'Periode', K.danaPeriode, { ph: 'mis. Desember 2026' }) + fld('kDKep', 'Untuk keperluan', K.danaKeperluan, { ph: 'mis. perayaan Kathina' }) +
      fld('kDMul', 'Hitung mulai tanggal', mulai, { type: 'date', hint: 'Kosongkan untuk menghitung semua transaksi' }) + fld('kDSel', 'Sampai tanggal', selesai, { type: 'date' }) +
      '</div><div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="dana">Simpan</button></div></section>' +
      '<section class="kartu"><h2>Transaksi <span style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-1 kecil" type="button" data-baru="DANA" data-jenis="Masuk">+ Dana Masuk</button><button class="btn btn-2 kecil" type="button" data-baru="DANA" data-jenis="Keluar">+ Dana Keluar</button></span></h2>' +
      '<div class="filter">' + [['semua', 'Semua'], ['Masuk', 'Dana Masuk'], ['Keluar', 'Dana Keluar']].map(function (f) { return '<button type="button" data-f="' + f[0] + '" class="' + (FDANA === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div><div class="daftar-data">' +
      (tampilD.length ? tampilD.map(function (x) {
        return '<div class="dd"><div class="tx"><b>' + esc(x.jenis === 'Masuk' ? x.nama : x.keterangan) + '<span class="tag ' + (x.jenis === 'Masuk' ? 'm">Masuk' : 'k">Keluar') + '</span></b><small>' + tg(x.tanggal) + (x.jenis === 'Masuk' && x.keterangan ? ' · ' + esc(x.keterangan) : '') + '</small></div><span class="nom" style="color:' + (x.jenis === 'Masuk' ? '#4F7F17' : '#D93A3A') + '">' + rp(x.nominal) + '</span>' +
          '<div class="ak"><button type="button" data-ubah="DANA" data-id="' + esc(x.id) + '">Ubah</button><button type="button" class="h" data-hapus="DANA" data-id="' + esc(x.id) + '">Hapus</button></div></div>';
      }).join('') : '<p class="kosong-k">Belum ada transaksi.</p>') + '</div></section>' +
      '<section class="kartu"><h2>Pertanggungjawaban Dana <button class="btn btn-1 kecil" type="button" data-baru="LAMPIRAN">+ Unggah Lampiran</button></h2><div class="daftar-data">' +
      ((S.lampiran || []).length ? S.lampiran.map(function (x) {
        var pdf = /pdf/.test(x.mime || '');
        return '<div class="dd">' + (pdf ? '<span class="th" style="color:#D93A3A">PDF</span>' : '<img class="th" src="' + esc(gambar(x.file, 160)) + '" alt="">') + '<div class="tx"><b>' + esc(x.judul) + '</b><small>' + tg(x.tanggal) + ' · ' + esc(x.nama || '') + '</small></div><div class="ak"><button type="button" data-ubah="LAMPIRAN" data-id="' + esc(x.id) + '">Ubah</button><button type="button" class="h" data-hapus="LAMPIRAN" data-id="' + esc(x.id) + '">Hapus</button></div></div>';
      }).join('') : '<p class="kosong-k">Belum ada lampiran. Unggah nota, kuitansi, atau laporan (PDF/JPG/PNG).</p>') + '</div></section>';
  }
}

/* ---------- simpan konten ---------- */
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-simpan]'); if (!b) return;
  var s = b.getAttribute('data-simpan'), d = {};
  if (s === 'identitas') { d = { nama: v('kNama'), slogan: v('kSlogan'), alamat: v('kAlamat'), linkMaps: v('kMaps'), whatsapp: v('kWa').replace(/\D/g, '').replace(/^0/, '62'), instagram: v('kIg').replace(/^@/, ''), email: v('kEmail'), sambutan: v('kSambut') }; if (!d.nama) return toast('Nama cetiya wajib diisi.', true); }
  if (s === 'profil') d = { profil: paragraf(v('kProfil')), infoSingkat: ambilPasang('pInfo'), jadwal: ambilPasang('pJadwal') };
  if (s === 'visi') d = { visi: v('kVisi'), misi: v('kMisi').split('\n').map(function (x) { return x.trim(); }).filter(Boolean), nilai: ambilPasang('pNilai') };
  if (s === 'donasi') d = { rekening: ambilPasang('pRek').map(function (r) { return { bank: r[0], nomor: r[1], atasNama: r[2] }; }), tujuanDonasi: ambilPasang('pTujuan') };
  if (s === 'periode') d = { periode: v('kPeriode') };
  if (s === 'donor') { d = { donorKontak: ambilPasang('pKontak').slice(0, 3), donorMaps: v('kDMaps') }; }
  if (s === 'dana') { d = { danaPeriode: v('kDPer'), danaKeperluan: v('kDKep'), danaMulai: v('kDMul'), danaSelesai: v('kDSel') }; if (d.danaMulai && d.danaSelesai && d.danaMulai > d.danaSelesai) return toast('Tanggal mulai harus sebelum tanggal selesai.', true); }
  kirim('simpanKonten', { data: d });
});
document.addEventListener('click', function (e) {
  var f = e.target.closest('[data-f]'); if (!f) return; FDANA = f.getAttribute('data-f'); tampil();
});

/* ---------- formulir tambah/ubah ---------- */
var FORM = {
  STRUKTUR: { judul: 'Pengurus', f: [
    { k: 'tingkat', l: 'Tingkat dalam bagan', t: 'select', o: [['1', '1 · Paling atas (mis. Pembina)'], ['2', '2 · (mis. Ketua)'], ['3', '3 · (mis. Wakil, Sekretaris, Bendahara)'], ['4', '4 · (mis. Seksi-seksi)'], ['5', '5'], ['6', '6']] },
    { k: 'jabatan', l: 'Jabatan', w: 1 }, { k: 'nama', l: 'Nama', w: 1 },
    { k: 'urut', l: 'Urutan', t: 'number', h: 'Urutan dari kiri dalam satu tingkat' },
    { k: 'foto', l: 'Foto', t: 'file', acc: 'image/jpeg,image/png,image/webp', maks: 600 } ] },
  ARTIKEL: { judul: 'Artikel', f: [
    { k: 'judul', l: 'Judul', w: 1 }, { k: 'tanggal', l: 'Tanggal', t: 'date', w: 1 }, { k: 'kategori', l: 'Kategori', ph: 'mis. Renungan, Kegiatan, Meditasi' }, { k: 'penulis', l: 'Penulis' },
    { k: 'isi', l: 'Isi artikel', t: 'area', rows: 12, h: 'Pisahkan paragraf dengan satu baris kosong.' },
    { k: 'ringkas', l: 'Ringkasan (opsional)', t: 'area', rows: 2, h: 'Tampil di daftar artikel. Bila kosong, diambil otomatis dari awal isi.' },
    { k: 'sampul', l: 'Foto sampul', t: 'file', acc: 'image/jpeg,image/png,image/webp', maks: 1600 },
    { k: 'youtube', l: 'Link video YouTube (opsional)', ph: 'https://youtu.be/...', h: 'Video diputar langsung di halaman artikel.' },
    { k: 'tampil', l: 'Tampilkan di website', t: 'select', o: [['Ya', 'Ya, tampilkan'], ['Tidak', 'Tidak, simpan sebagai draf']] } ] },
  AGENDA: { judul: 'Agenda', f: [
    { k: 'judul', l: 'Nama agenda', w: 1 }, { k: 'tanggal', l: 'Tanggal', t: 'date', w: 1 }, { k: 'jam', l: 'Jam', ph: 'mis. 08.00 – 11.00 WIB' },
    { k: 'kategori', l: 'Kategori', ph: 'mis. Puja Bakti, Sosial, Meditasi' }, { k: 'tempat', l: 'Tempat' },
    { k: 'keterangan', l: 'Deskripsi', t: 'area', rows: 4, h: 'Tampil di website dan di gambar "Bagikan Agenda".' },
    { k: 'penceramah', l: 'Nama penceramah (opsional)', ph: 'mis. Bhikkhu ...' },
    { k: 'foto', l: 'Foto penceramah (opsional)', t: 'file', acc: 'image/jpeg,image/png,image/webp', maks: 800, h: 'Bila ada, foto ikut tampil di website dan di gambar bagikan.' } ] },
  DANA: { judul: 'Dana', f: [] },
  LAMPIRAN: { judul: 'Lampiran Pertanggungjawaban', f: [
    { k: 'judul', l: 'Judul dokumen', w: 1, ph: 'mis. Nota pembelian perlengkapan puja' }, { k: 'tanggal', l: 'Tanggal', t: 'date', w: 1 },
    { k: 'file', l: 'Berkas (PDF, JPG, PNG · maks. 10 MB)', t: 'file', acc: 'application/pdf,image/jpeg,image/png', maks: 2000 } ] },
};
function formDana(jenis) {
  return [{ k: 'jenis', t: 'hidden', d: jenis }, { k: 'tanggal', l: 'Tanggal', t: 'date', w: 1 }, { k: 'nominal', l: 'Nominal (Rp)', t: 'rp', w: 1 }].concat(jenis === 'Masuk'
    ? [{ k: 'nama', l: 'Nama donatur', ph: 'Kosongkan bila ingin ditulis "Hamba Dhamma"' }, { k: 'keterangan', l: 'Catatan (opsional)', ph: 'mis. Untuk dana Kathina' }]
    : [{ k: 'keterangan', l: 'Keterangan penggunaan', w: 1, ph: 'mis. Pembayaran listrik bulan Desember' }]);
}
var berkasBaru = null;
function bukaForm(tab, item, jenis) {
  var cfg = FORM[tab], o = item || {}, F = tab === 'DANA' ? formDana(o.jenis || jenis) : cfg.f;
  berkasBaru = null;
  var judul = (item ? 'Ubah ' : 'Tambah ') + (tab === 'DANA' ? 'Dana ' + (o.jenis || jenis) : cfg.judul);
  var html = F.map(function (f) {
    var val = o[f.k] != null ? o[f.k] : (f.d != null ? f.d : (f.t === 'date' ? hariIni() : (f.k === 'tingkat' ? '4' : '')));
    if (f.t === 'hidden') return '<input type="hidden" id="f_' + f.k + '" value="' + esc(val) + '">';
    var inp;
    if (f.t === 'select') inp = '<select id="f_' + f.k + '">' + f.o.map(function (x) { return '<option value="' + x[0] + '"' + (String(val) === x[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>';
    else if (f.t === 'area') inp = '<textarea id="f_' + f.k + '" rows="' + (f.rows || 4) + '">' + esc(val) + '</textarea>';
    else if (f.t === 'rp') inp = '<input id="f_' + f.k + '" inputmode="numeric" value="' + (val ? Math.round(+val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : '') + '" placeholder="0">';
    else if (f.t === 'file') {
      var ada = o[f.k], pdf = /pdf/.test(o.mime || '');
      inp = '<input id="f_' + f.k + '" type="file" accept="' + f.acc + '"><div class="pv" id="pv_' + f.k + '">' + (ada ? (pdf ? '<span class="th" style="width:84px;height:84px;display:grid;place-items:center;border-radius:12px;background:#FFF0F0;color:#D93A3A;font-weight:800">PDF</span>' : '<img src="' + esc(gambar(ada, 300)) + '" alt="">') + (tab !== 'LAMPIRAN' ? '<label><input type="checkbox" id="f_hapus"> Hapus foto</label>' : '') : '') + '</div>';
    }
    else inp = '<input id="f_' + f.k + '" type="' + (f.t || 'text') + '" value="' + esc(val) + '">';
    if (f.ph) inp = inp.replace('<input id', '<input placeholder="' + esc(f.ph) + '" id');
    return '<div class="fld"><label for="f_' + f.k + '">' + f.l + (f.w ? ' <span style="color:#C92A2A">*</span>' : '') + '</label>' + inp + (f.h ? '<small>' + f.h + '</small>' : '') + '</div>';
  }).join('');
  var m = document.createElement('div'); m.className = 'mb';
  m.innerHTML = '<form class="mf" novalidate><h3>' + esc(judul) + '</h3>' + html + '<div class="simpan-bar"><button type="button" class="btn btn-2" data-batal>Batal</button><button type="submit" class="btn btn-1">Simpan</button></div></form>';
  document.body.appendChild(m); document.body.style.overflow = 'hidden';
  var tutup = function () { m.remove(); document.body.style.overflow = ''; };
  m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('[data-batal]')) tutup(); });
  var rpI = m.querySelector('#f_nominal');
  if (rpI) rpI.addEventListener('input', function () { var n = rpI.value.replace(/\D/g, ''); rpI.value = n ? (+n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : ''; });
  var fi = F.filter(function (f) { return f.t === 'file'; })[0];
  if (fi) m.querySelector('#f_' + fi.k).addEventListener('change', function (e) {
    var file = e.target.files[0]; if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast('Berkas terlalu besar (maks. 10 MB).', true); e.target.value = ''; return; }
    siapkanBerkas(file, fi.maks).then(function (b) {
      berkasBaru = b;
      $('#pv_' + fi.k).innerHTML = /pdf/.test(b.mime) ? '<span style="font-weight:700;color:#D93A3A">PDF · ' + esc(file.name) + '</span>' : '<img src="data:' + b.mime + ';base64,' + b.data + '" alt="">';
    }).catch(function (er) { toast(er.message, true); });
  });
  m.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = item ? { id: item.id } : {};
    F.forEach(function (f) { if (f.t !== 'file') { var el = m.querySelector('#f_' + f.k); d[f.k] = f.t === 'rp' ? el.value.replace(/\D/g, '') : el.value.trim(); } });
    var kurang = F.filter(function (f) { return f.w && !d[f.k]; })[0];
    if (kurang) { toast(kurang.l + ' wajib diisi.', true); return; }
    if (tab === 'ARTIKEL' && !d.isi && !d.youtube) { toast('Isi artikel atau link YouTube wajib diisi.', true); return; }
    if (tab === 'LAMPIRAN' && !item && !berkasBaru) { toast('Pilih berkas lampiran terlebih dahulu.', true); return; }
    var hp = m.querySelector('#f_hapus');
    kirim('simpan', { tabel: tab, data: d, berkas: berkasBaru, hapusBerkas: !!(hp && hp.checked) }).then(tutup, function () { });
  });
  var pertama = m.querySelector('input:not([type=hidden]),textarea,select'); if (pertama) pertama.focus();
}
// gambar diperkecil di perangkat sebelum diunggah agar cepat
function siapkanBerkas(file, maks) {
  return new Promise(function (res, rej) {
    var rd = new FileReader();
    if (file.type === 'application/pdf') { rd.onload = function () { res({ data: String(rd.result).split(',')[1], mime: 'application/pdf', nama: file.name }); }; rd.onerror = function () { rej(new Error('Berkas gagal dibaca.')); }; rd.readAsDataURL(file); return; }
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { rej(new Error('Gunakan berkas JPG, PNG, atau PDF.')); return; }
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, maks / Math.max(im.width, im.height)), cv = document.createElement('canvas');
        cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
        var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(im, 0, 0, cv.width, cv.height);
        res({ data: cv.toDataURL('image/jpeg', 0.86).split(',')[1], mime: 'image/jpeg', nama: file.name.replace(/\.\w+$/, '') + '.jpg' });
      };
      im.onerror = function () { rej(new Error('Gambar gagal dibaca.')); };
      im.src = rd.result;
    };
    rd.readAsDataURL(file);
  });
}
function cari(tab, id) { var key = { STRUKTUR: 'struktur', ARTIKEL: 'artikel', AGENDA: 'agenda', DANA: 'dana', LAMPIRAN: 'lampiran' }[tab]; return (S[key] || []).filter(function (x) { return x.id === id; })[0]; }
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-baru]'); if (b) { bukaForm(b.getAttribute('data-baru'), null, b.getAttribute('data-jenis')); return; }
  b = e.target.closest('[data-ubah]'); if (b) { bukaForm(b.getAttribute('data-ubah'), cari(b.getAttribute('data-ubah'), b.getAttribute('data-id'))); return; }
  b = e.target.closest('[data-hapus]'); if (b) {
    var tab = b.getAttribute('data-hapus'), x = cari(tab, b.getAttribute('data-id'));
    var nm = x ? (x.judul || x.nama || x.keterangan || 'data ini') : 'data ini';
    if (!confirm('Hapus "' + nm + '"?' + (tab === 'LAMPIRAN' || x && (x.foto || x.sampul) ? '\nBerkas terkait juga ikut dihapus.' : '') + '\nTindakan ini tidak dapat dibatalkan.')) return;
    kirim('hapus', { tabel: tab, id: x.id }, 'Terhapus.');
  }
});


/* ---------- cetak poster ---------- */
var PS = { jenis: 'kebaktian', rasio: '9:16', data: {}, logo: null };
var FPOSTER = {
  kebaktian: [['judul', 'Judul kegiatan', 'judulpilih', 'Puja Bakti Visakha'], ['tema', 'Tema', 'text', '', 'mis. Menumbuhkan Cinta Kasih dalam Keluarga'], ['sinopsis', 'Sinopsis tema (opsional)', 'area', '', 'Ringkasan singkat isi tema, 2–4 kalimat. Ikut tampil di poster dan caption.'], ['tanggal', 'Hari & tanggal', 'date'], ['jam', 'Jam', 'text', '', 'mis. 08.00 – 10.00 WIB'], ['penceramah', 'Nama pembabar Dhamma / pembicara', 'text'], ['foto', 'Foto (opsional — tanpa foto, tata letak menyesuaikan)', 'file'], ['tempat', 'Lokasi', 'text', 'Cetiya Cagadhamma'], ['patokan', 'Patokan lokasi (opsional)', 'text', '', 'mis. Seberang ...'], ['kontak', 'No. HP kontak', 'text', '0878-0947-4214'], ['kontakNama', 'Kontak atas nama', 'text', 'Mista Wijaya'], ['rekening', 'Rekening dana', 'text', 'BCA 8832-0092-44'], ['rekNama', 'Rekening atas nama', 'text', 'Mista Wijaya/Ihwan']],
  duka: [['versi', 'Pilih desain', 'versi', '1'], ['foto', 'Foto mendiang (opsional)', 'file'], ['nama', 'Nama mendiang', 'text', '', 'mis. Bpk. Tan Tjui Liong'], ['keterangan', 'Keterangan', 'area', '', 'mis. Iyong (Papa dari Sdr. Surya/Uya)']],
  donor: [['tanggal', 'Tanggal pelaksanaan', 'date'], ['jam', 'Pukul', 'text', '09.00 - 12.00 WIB', 'mis. 09.00 - 12.00 WIB'], ['tempat', 'Tempat', 'text', 'Cetiya Caga Dhamma']],
  bazar: [['tanggal', 'Tanggal', 'date']],
  smb: [['judul', 'Judul kegiatan', 'text'], ['tema', 'Tema', 'text'], ['tanggal', 'Hari & tanggal', 'date'], ['jam', 'Jam', 'text'], ['penceramah', 'Nama pembicara', 'text'], ['tempat', 'Tempat (opsional)', 'text', '', 'Bila kosong: nama cetiya'], ['foto', 'Foto pembicara', 'file']],
};
var IKON_P = { kebaktian: '🙏', duka: '🕯️', donor: '🩸', bazar: '🎪', smb: '🌈' };
function asetPoster(K) {
  var wa = String(K.whatsapp || '').replace(/^62/, '0');
  var kontak = document.getElementById('pKontak') ? ambilPasang('pKontak').slice(0, 3) : ((K.donorKontak && K.donorKontak.length) ? K.donorKontak : null);
  var mapsEl = document.getElementById('kDMaps'); if (mapsEl) K = Object.assign({}, K, { donorMaps: mapsEl.value.trim() });
  return { pujaBg: PS.pujaBg, slogan: K.slogan, logo: PS.logo, logoFull: PS.logoFull, bunga: PS.bunga, donorBg: PS.donorBg, kontak: kontak, maps: K.donorMaps != null && K.donorMaps !== '' ? K.donorMaps : 'https://maps.app.goo.gl/WxYKGJQ38Adst5dJ6', nama: K.nama || 'Cetiya Cagadhamma', slogan: K.slogan || '', ig: K.instagram || '', wa: wa, web: location.host + location.pathname.replace(/\/admin\/.*$/, '').replace(/\/$/, '') };
}
function rasioDaftar() { return PS.jenis === 'donor' ? [['4:5', 'Feed 4:5 (asli)'], ['9:16', 'Story / Status 9:16']] : [['9:16', 'Story / Status 9:16'], ['3:4', 'Feed 3:4']]; }
function kontakDonorHtml(K) {
  var kk = (K.donorKontak && K.donorKontak.length) ? K.donorKontak : [['Hera', '0882-8964-8536'], ['Nicky', '0812-8832-0531'], ['Aldi', '0877-8078-8924']];
  return '<section class="kartu"><h2>Kontak Person Donor Darah</h2><p class="kosong-k" style="padding-top:0">Tersimpan untuk poster dan caption berikutnya. Poster memuat 3 kontak (sesuai kolom di desain).</p>' +
    '<div class="fld"><label>Kontak</label>' + pasang('pKontak', kk, 2, ['Nama', 'Nomor HP, mis. 0812-3456-7890']) + '</div>' +
    fld('kDMaps', 'Link Google Maps lokasi (untuk caption)', K.donorMaps != null ? K.donorMaps : 'https://maps.app.goo.gl/WxYKGJQ38Adst5dJ6', { ph: 'https://maps.app.goo.gl/...' }) +
    '<div class="simpan-bar"><button class="btn btn-1" type="button" data-simpan="donor">Simpan Kontak</button></div></section>';
}
function tampilPoster(P, K) {
  if (!rasioDaftar().some(function (r) { return r[0] === PS.rasio; })) PS.rasio = rasioDaftar()[0][0];
  var d = PS.data[PS.jenis] = PS.data[PS.jenis] || {};
  FPOSTER[PS.jenis].forEach(function (f) { if (d[f[0]] == null && f[3]) d[f[0]] = f[3]; });
  var form = FPOSTER[PS.jenis].map(function (f) {
    var k = f[0], id = 'p_' + k;
    if (f[2] === 'file') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><input id="' + id + '" type="file" accept="image/jpeg,image/png,image/webp">' + (d[k] ? '<div class="pv"><img src="' + d[k].src + '" alt=""><label><input type="checkbox" id="p_hapusFoto"> Hapus foto</label></div>' +
      '<div class="atur-foto" style="margin-top:10px;padding:12px 14px;border:1px solid rgba(142,50,0,.18);border-radius:14px;background:rgba(255,255,255,.6)"><b style="display:block;margin-bottom:6px">Atur posisi foto</b>' +
      [['p_fz', 'Perbesar', 100, 300, Math.round((d.fotoZoom || 1) * 100)], ['p_fx', 'Geser kiri ↔ kanan', -100, 100, Math.round((d.fotoX || 0) * 100)], ['p_fy', 'Geser atas ↕ bawah', -100, 100, Math.round((d.fotoY || 0) * 100)]].map(function (r) { return '<label for="' + r[0] + '" style="display:block;font-size:13px;margin-top:6px">' + r[1] + '</label><input id="' + r[0] + '" type="range" min="' + r[2] + '" max="' + r[3] + '" value="' + r[4] + '" style="width:100%">'; }).join('') +
      '<button type="button" class="btn btn-2 kecil" data-freset style="margin-top:8px">Kembalikan posisi awal</button><small style="display:block;margin-top:6px">Tips: perbesar dulu, lalu geser agar wajah pas di tengah.</small></div>' : '') + '</div>';
    if (f[2] === 'versi') return '<div class="fld"><label>' + f[1] + '</label><div class="rasio" style="margin-bottom:4px">' + [['1', 'Klasik'], ['2', 'Pita Navy'], ['3', 'Malam Teduh']].map(function (v) { return '<button type="button" data-pv="' + v[0] + '" class="' + (String(d.versi || '1') === v[0] ? 'on' : '') + '">' + v[0] + ' · ' + v[1] + '</button>'; }).join('') + '</div><small>Tanpa foto, nama dan teks otomatis diperbesar agar memenuhi poster.</small></div>';
    if (f[2] === 'judulpilih') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><div class="rasio" style="flex-wrap:wrap;margin-bottom:8px">' + PosterPuja.JUDUL.map(function (j) { return '<button type="button" data-pjudul="' + esc(j) + '" class="' + (d[k] === j ? 'on' : '') + '" style="flex:1 1 auto">' + esc(j) + '</button>'; }).join('') + '</div><input id="' + id + '" type="text" value="' + esc(d[k] || '') + '" placeholder="Atau ketik judul lain"></div>';
    if (f[2] === 'cek') return '<label class="cek"><input type="checkbox" id="' + id + '"' + (d[k] ? ' checked' : '') + '> ' + f[1] + '</label>';
    if (f[2] === 'area') return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><textarea id="' + id + '" rows="3" placeholder="' + esc(f[4] || '') + '">' + esc(d[k] || '') + '</textarea></div>';
    return '<div class="fld"><label for="' + id + '">' + f[1] + '</label><input id="' + id + '" type="' + f[2] + '" value="' + esc(d[k] || '') + '" placeholder="' + esc(f[4] || '') + '"></div>';
  }).join('');
  if (PS.jenis === 'bazar') form += '<p class="kosong-k" style="padding-top:0">Catatan tetap di poster: "Wajib membawa alat makan (botol, kotak makan, dan sendok), serta Absensi untuk penukaran kupon".</p>';
  P.innerHTML = '<div class="ps"><div>' +
    '<section class="kartu"><h2>Pilih Poster</h2><div class="jenis">' + Object.keys(Poster.JENIS).map(function (j) { return '<button type="button" data-pj="' + j + '" class="' + (PS.jenis === j ? 'on' : '') + '"><span>' + IKON_P[j] + '</span>' + Poster.JENIS[j].nama + '</button>'; }).join('') + '</div>' +
    '<div class="rasio">' + rasioDaftar().map(function (r) { return '<button type="button" data-pr="' + r[0] + '" class="' + (PS.rasio === r[0] ? 'on' : '') + '">' + r[1] + '</button>'; }).join('') + '</div>' +
    '<div id="pForm">' + form + '</div></section>' + (PS.jenis === 'donor' ? kontakDonorHtml(K) : '') +
    '<section class="kartu cap"><h2>Caption <button type="button" class="btn btn-2 kecil" id="pSalin">Salin Caption</button></h2><textarea id="pCap"></textarea><small class="kosong-k">Caption dibuat otomatis dari isian, boleh diubah sebelum disalin.</small></section>' +
    '</div><aside class="pratinjau"><div class="bingkai"><img id="pImg" alt="Pratinjau poster"></div><div class="tombol"><button type="button" class="btn btn-1" id="pUnduh">Unduh Poster</button><button type="button" class="btn btn-2 hidden" id="pBagi">Bagikan</button></div></aside></div>';
  gambarPoster(true);
}
function bacaPosterForm() {
  var d = PS.data[PS.jenis];
  FPOSTER[PS.jenis].forEach(function (f) {
    var el = document.getElementById('p_' + f[0]); if (!el || f[2] === 'file' || f[2] === 'versi') return;
    d[f[0]] = f[2] === 'cek' ? el.checked : el.value;
  });
  var fz = document.getElementById('p_fz'); if (fz) { d.fotoZoom = (+fz.value || 100) / 100; d.fotoX = (+document.getElementById('p_fx').value || 0) / 100; d.fotoY = (+document.getElementById('p_fy').value || 0) / 100; }
  var hf = document.getElementById('p_hapusFoto'); if (hf && hf.checked) { delete d.foto; tampil(); }
}
var tPoster;
function gambarPoster(capBaru) {
  clearTimeout(tPoster);
  tPoster = setTimeout(function () {
    var muat = function (k, src) { return PS[k] ? Promise.resolve() : new Promise(function (r) { var i = new Image(); i.onload = function () { PS[k] = i; r(); }; i.onerror = r; i.src = src; }); };
    var muatLogo = Promise.all([muat('logo', '../logo-cetiya-icon.png'), muat('logoFull', '../logo-cetiya.png'), muat('bunga', '../poster-bunga.png'), PS.jenis === 'kebaktian' ? muat('pujaBg', '../poster-pujabakti-bg.jpg') : null, PS.jenis === 'donor' ? muat('donorBg', '../poster-donor-template.jpg') : null]);
    var huruf = document.fonts ? Promise.race([Promise.all(['700 40px "Cinzel"', '700 60px "Lora"', 'italic 500 40px "Lora"', '800 40px "Plus Jakarta Sans"', '500 30px "Plus Jakarta Sans"', '700 30px "Plus Jakarta Sans"', '800 40px "Cinzel"', 'italic 600 40px "Lora"', 'italic 700 40px "Lora"', '600 34px "Lora"', '500 26px "Roboto Condensed"'].map(function (f) { return document.fonts.load(f); })), new Promise(function (r) { setTimeout(r, 2500); })]) : null;
    Promise.all([muatLogo, huruf]).then(function () {
      var A = asetPoster(S.konten || {}), d = PS.data[PS.jenis], img = $('#pImg'); if (!img) return;
      if (d.foto) d.foto._atur = { x: d.fotoX || 0, y: d.fotoY || 0, z: d.fotoZoom || 1 };
      var cv = Poster.render(PS.jenis, d, PS.rasio, A);
      PS.cv = cv; img.src = cv.toDataURL('image/jpeg', 0.9);
      if (capBaru || !PS.capUbah) { $('#pCap').value = Poster.caption(PS.jenis, d, A); PS.capUbah = false; }
      cv.toBlob(function (b) { PS.blob = b; var f = new File([b], namaPoster(), { type: 'image/png' }); $('#pBagi').classList.toggle('hidden', !(navigator.canShare && navigator.canShare({ files: [f] }))); }, 'image/png');
    });
  }, 200);
}
function namaPoster() { var d = PS.data[PS.jenis] || {}; return 'poster-' + PS.jenis + '-' + (d.tanggal || d.nama || 'cetiya').toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30) + '-' + PS.rasio.replace(':', 'x') + '.png'; }
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-pj]'); if (b) { bacaPosterForm(); PS.jenis = b.getAttribute('data-pj'); if (PS.jenis === 'donor') PS.rasio = '4:5'; PS.capUbah = false; tampil(); return; }
  b = e.target.closest('[data-pjudul]'); if (b) { var ij = document.getElementById('p_judul'); ij.value = b.getAttribute('data-pjudul'); document.querySelectorAll('[data-pjudul]').forEach(function (x) { x.classList.toggle('on', x === b); }); bacaPosterForm(); gambarPoster(false); return; }
  b = e.target.closest('[data-freset]'); if (b) { var dd = PS.data[PS.jenis]; dd.fotoX = 0; dd.fotoY = 0; dd.fotoZoom = 1; ['p_fx', 'p_fy'].forEach(function (i) { document.getElementById(i).value = 0; }); document.getElementById('p_fz').value = 100; gambarPoster(false); return; }
  b = e.target.closest('[data-pv]'); if (b) { bacaPosterForm(); PS.data[PS.jenis].versi = b.getAttribute('data-pv'); document.querySelectorAll('[data-pv]').forEach(function (x) { x.classList.toggle('on', x === b); }); gambarPoster(false); return; }
  b = e.target.closest('[data-pr]'); if (b) { PS.rasio = b.getAttribute('data-pr'); document.querySelectorAll('[data-pr]').forEach(function (x) { x.classList.toggle('on', x === b); }); gambarPoster(false); return; }
  if (e.target.closest('#pUnduh') && PS.blob) { var a = document.createElement('a'); a.href = URL.createObjectURL(PS.blob); a.download = namaPoster(); document.body.appendChild(a); a.click(); a.remove(); toast('Poster diunduh.'); return; }
  if (e.target.closest('#pBagi') && PS.blob) { navigator.share({ files: [new File([PS.blob], namaPoster(), { type: 'image/png' })], text: $('#pCap').value }).catch(function () { }); return; }
  if (e.target.closest('#pSalin')) { var t = $('#pCap'); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { toast('Caption disalin.'); }, function () { t.select(); document.execCommand('copy'); toast('Caption disalin.'); }); }
});
document.addEventListener('input', function (e) {
  if (e.target.id === 'pCap') { PS.capUbah = true; return; }
  if (e.target.closest && e.target.closest('#pForm') && e.target.type !== 'file') { bacaPosterForm(); gambarPoster(false); }
  if (e.target.closest && (e.target.closest('#pKontak') || e.target.id === 'kDMaps')) gambarPoster(false);
});
document.addEventListener('change', function (e) {
  if (e.target.id === 'p_hapusFoto' || e.target.id === 'p_tanpaFoto') { bacaPosterForm(); gambarPoster(false); return; }
  if (!e.target.id || e.target.id !== 'p_foto') return;
  var file = e.target.files[0]; if (!file) return;
  if (!/^image\//.test(file.type)) { toast('Pilih berkas gambar (JPG/PNG).', true); return; }
  var rd = new FileReader(); rd.onload = function () { var im = new Image(); im.onload = function () { bacaPosterForm(); var dd = PS.data[PS.jenis]; dd.foto = im; dd.fotoX = 0; dd.fotoY = 0; dd.fotoZoom = 1; tampil(); }; im.src = rd.result; }; rd.readAsDataURL(file);
});

/* ---------- mulai ---------- */
if (!API) { $('#lMsg').textContent = 'Alamat API belum diisi di data.js. Lihat panduan pemasangan.'; }
else if (Sesi.ambil(TK)) {
  $('#vLogin').classList.add('hidden'); $('#vApp').classList.remove('hidden');
  $('#panel').innerHTML = '<div class="memuat"><span class="spin"></span>Memuat data …</div>';
  api('semua').then(function (d) { S = d; tampil(); }).catch(function () { keluar(true); });
}
})();
