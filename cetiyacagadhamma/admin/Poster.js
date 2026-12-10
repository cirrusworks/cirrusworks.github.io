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
  function cover(c, img, x, y, w, h) {
    var s = Math.max(w / img.width, h / img.height), sw = w / s, sh = h / s;
    c.drawImage(img, (img.width - sw) / 2, Math.max(0, (img.height - sh) / 2 - (img.height - sh) * 0.15), sw, sh, x, y, w, h);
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
  function duka(c, W, H, d, A) {
    var t = TEMA.duka, tall = H > 1600, cx = W / 2, pakaiFoto = d.foto && !d.tanpaFoto;
    latar(c, W, H, t, 'duka');
    var atas = kepala(c, W, t, A, 'duka') + 40, bawah = kaki(c, W, H, t, A) - 40, B = [];
    B.push({ h: 110, g: function (y) {
      c.textAlign = 'center'; c.font = '800 26px ' + SANS; spasi(c, 8); c.fillStyle = t.emas; c.fillText('TURUT BERDUKA CITA', cx, y + 26); spasi(c, 0);
      c.font = 'italic 500 40px ' + SERIF; c.fillStyle = t.redup; c.fillText('Aniccā vata saṅkhārā', cx, y + 92); c.textAlign = 'left';
    } });
    if (pakaiFoto) { var fw = tall ? 470 : 340, fh = tall ? 600 : 430; B.push({ h: fh + 20, g: function (y) { fotoOval(c, d.foto, cx, y + fh / 2 + 10, fw, fh, t.emas); } }); }
    var besar = pakaiFoto ? (tall ? 76 : 64) : (tall ? 130 : 108);
    var N = pas(c, d.nama || 'Nama Mendiang', function (s) { return '700 ' + s + 'px ' + SERIF; }, W - 180, pakaiFoto ? 2 : 3, besar, 46);
    B.push({ h: N.b.length * N.s * 1.15 + (pakaiFoto ? 0 : 30), g: function (y) {
      if (!pakaiFoto) { c.fillStyle = t.emas; c.fillRect(cx - 60, y, 120, 3); y += 30; }
      c.font = '700 ' + N.s + 'px ' + SERIF; c.fillStyle = t.judul; tulis(c, N.b, cx, y + N.s * 0.92, N.s * 1.15);
    } });
    if (d.keterangan) {
      var K = pas(c, d.keterangan, function (s) { return 'italic 500 ' + s + 'px ' + SERIF; }, W - 220, 4, pakaiFoto ? 38 : 44, 28);
      B.push({ h: K.b.length * K.s * 1.4, g: function (y) { c.font = 'italic 500 ' + K.s + 'px ' + SERIF; c.fillStyle = t.teks; tulis(c, K.b, cx, y + K.s, K.s * 1.4); } });
    }
    B.push({ h: 96, g: function (y) {
      c.fillStyle = t.emas; c.fillRect(cx - 40, y, 80, 2);
      c.textAlign = 'center'; c.font = '500 30px ' + SANS; c.fillStyle = t.redup; c.fillText('Semoga mendiang terlahir di alam bahagia.', cx, y + 52);
      c.font = 'italic 500 28px ' + SERIF; c.fillText('Sabbe sattā bhavantu sukhitattā', cx, y + 92); c.textAlign = 'left';
    } });
    susun(B, atas, bawah, 24, tall ? 70 : 40);
  }
  function donor(c, W, H, d, A) {
    var t = TEMA.donor, tall = H > 1600, cx = W / 2;
    latar(c, W, H, t, 'donor');
    var atas = kepala(c, W, t, A, 'donor') + 90, bawah = kaki(c, W, H, t, A) - 40, B = [];
    var th = tall ? 240 : 170;
    B.push({ h: th, g: function (y) { tetes(c, cx, y + th / 2, th, '#C8102E'); c.save(); c.strokeStyle = '#fff'; c.lineWidth = th * 0.07; c.lineCap = 'round'; var py = y + th * 0.62, s = th * 0.14; c.beginPath(); c.moveTo(cx - s, py); c.lineTo(cx + s, py); c.moveTo(cx, py - s); c.lineTo(cx, py + s); c.stroke(); c.restore(); } });
    B.push({ h: tall ? 250 : 200, g: function (y) {
      c.textAlign = 'center'; c.fillStyle = t.judul; c.font = '800 ' + (tall ? 132 : 112) + 'px ' + SANS; spasi(c, 2);
      c.fillText('DONOR', cx, y + (tall ? 112 : 96)); c.fillText('DARAH', cx, y + (tall ? 238 : 196)); spasi(c, 0); c.textAlign = 'left';
    } });
    B.push({ h: 60, g: function (y) { c.textAlign = 'center'; c.font = 'italic 500 38px ' + SERIF; c.fillStyle = t.teks; c.fillText('Setetes darah Anda, harapan hidup bagi sesama', cx, y + 40); c.textAlign = 'left'; } });
    B.push(kartuInfo(c, W, [['tgl', tglPanjang(d.tanggal)], ['jam', d.jam], ['pin', d.tempat || A.nama]], t, tall));
    B.push({ h: 90, g: function (y) {
      c.textAlign = 'center'; c.font = '500 27px ' + SANS; c.fillStyle = t.redup;
      tulis(c, potong(bungkus(c, 'Terbuka untuk umum. Pastikan tubuh sehat, cukup istirahat, dan sudah makan sebelum mendonor.', W - 220), 2), cx, y + 32, 40);
    } });
    susun(B, atas, bawah, 22, tall ? 70 : 34);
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
    kebaktian: { nama: 'Kebaktian Umum', f: function (c, W, H, d, A) { ceramah(c, W, H, d, A, 'terang', 'KEBAKTIAN UMUM'); } },
    duka: { nama: 'Kedukaan', f: duka },
    donor: { nama: 'Donor Darah', f: donor },
    bazar: { nama: 'Bazar SMB', f: bazar },
    smb: { nama: 'Kegiatan SMB', f: function (c, W, H, d, A) { ceramah(c, W, H, d, A, 'smb', 'SEKOLAH MINGGU BUDDHA'); } },
  };

  function render(jenis, d, rasio, A) {
    var W = 1080, H = rasio === '3:4' ? 1440 : 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'); A.tinggi = H > 1600; JENIS[jenis].f(c, W, H, d, A); return cv;
  }

  /* ---------- caption ---------- */
  function caption(jenis, d, A) {
    var nm = A.nama || 'Cetiya Cagadhamma', tg = tglPanjang(d.tanggal), tempat = d.tempat || nm, web = A.web ? '\n🌐 ' + A.web : '';
    var ig = A.ig ? '@' + A.ig : nm, s = [];
    if (jenis === 'kebaktian' || jenis === 'smb') {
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
      s.push('🕯️ Turut Berduka Cita', '', 'Aniccā vata saṅkhārā — sungguh tidak kekal segala sesuatu yang berkondisi.', '');
      s.push('Keluarga besar ' + nm + ' turut berduka cita atas berpulangnya:', '', (d.nama || '[Nama Mendiang]'));
      if (d.keterangan) s.push(d.keterangan);
      s.push('', 'Semoga mendiang terlahir di alam bahagia, dan keluarga yang ditinggalkan diberi ketabahan serta ketenangan batin.', '', 'Sabbe sattā bhavantu sukhitattā 🙏', '', '#CetiyaCagadhamma #TurutBerdukaCita');
    } else if (jenis === 'donor') {
      s.push('🩸 Donor Darah Bersama ' + nm, '', 'Setetes darah Anda adalah harapan hidup bagi sesama. Mari berdana darah sebagai wujud cinta kasih (mettā) dan kepedulian.', '');
      if (tg) s.push('🗓️ ' + tg);
      if (d.jam) s.push('⏰ ' + d.jam);
      s.push('📍 ' + tempat, '', 'Terbuka untuk umum. Pastikan tubuh sehat, cukup istirahat, dan sudah makan sebelum mendonor.', '', 'Info lebih lanjut: ' + ig + web, '', '#CetiyaCagadhamma #DonorDarah #BerbagiKehidupan');
    } else if (jenis === 'bazar') {
      s.push('🎪 BAZAR SMB ' + nm + '! 🎉', '', 'Belanja, berbagi, dan bergembira bersama adik-adik Sekolah Minggu Buddha!', '');
      if (tg) s.push('🗓️ ' + tg);
      s.push('📍 ' + nm, '', '⚠️ Wajib membawa alat makan (botol, kotak makan, dan sendok), serta Absensi untuk penukaran kupon.', '', 'Sampai jumpa di bazar! 😊' + web, '', '#CetiyaCagadhamma #BazarSMB #SekolahMingguBuddha');
    }
    return s.join('\n');
  }

  window.Poster = { JENIS: JENIS, render: render, caption: caption, tglPanjang: tglPanjang };
})();
