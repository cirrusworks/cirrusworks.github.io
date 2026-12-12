/* Template poster Puja Bakti / Kegiatan / Agenda — Cetiya Cagadhamma
   Dipakai bersama oleh admin (Cetak Poster) dan halaman Agenda (Bagikan Agenda).
   PosterPuja.gambar(ctx, W, H, data, aset)  ·  PosterPuja.caption(data, aset)  */
(function () {
  var SANS = '"Plus Jakarta Sans", Arial, sans-serif';
  var PJ = { biru: '#23608C', biruT: '#1B4B6E', zaitun: '#5C7716', tinta: '#1F2A37', redup: '#4B5563' };
  var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var BAWAAN = { tempat: 'Cetiya Cagadhamma', kontak: '0878-0947-4214', kontakNama: 'Mista Wijaya', rekening: 'BCA 8832-0092-44', rekNama: 'Mista Wijaya/Ihwan', ig: 'cagadhamma', web: 'cirrusworks.my.id/cetiyacagadhamma' };
  var JUDUL = ['Puja Bakti Visakha', 'Puja Bakti Kamma Vipaka', 'Meditasi Cinta Kasih', 'Kathina', 'Waisak'];

  function nilai(d, k) { return d[k] != null && String(d[k]).trim() !== '' ? String(d[k]).trim() : BAWAAN[k]; }
  function tglPanjang(s) { if (!s) return ''; var t = new Date(s + 'T00:00:00'); if (isNaN(t)) return s; return HARI[t.getDay()] + ', ' + t.getDate() + ' ' + BULAN[t.getMonth()] + ' ' + t.getFullYear(); }
  function spasi(c, px) { if ('letterSpacing' in c) c.letterSpacing = px + 'px'; }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function bungkus(c, t, maks) {
    var out = [];
    String(t).split('\n').forEach(function (p) {
      var kata = p.split(/\s+/).filter(Boolean), kini = '';
      kata.forEach(function (w) { var u = kini ? kini + ' ' + w : w; if (c.measureText(u).width <= maks || !kini) kini = u; else { out.push(kini); kini = w; } });
      if (kini) out.push(kini);
    });
    return out;
  }
  function potong(c, b, n, maks) {
    if (b.length <= n) return b; b = b.slice(0, n);
    var s = b[n - 1] + '…'; while (s.length > 1 && c.measureText(s).width > maks) s = s.replace(/\s*\S+…$/, '…');
    b[n - 1] = s; return b;
  }
  // ukuran terbesar (besar..kecil) yang muat dalam n baris; bila tetap tidak muat, dipotong
  function pas(c, t, font, maks, n, besar, kecil) {
    for (var s = besar; s >= kecil; s -= 2) { c.font = font(s); var b = bungkus(c, t, maks); if (b.length <= n) return { s: s, b: b }; }
    c.font = font(kecil); return { s: kecil, b: potong(c, bungkus(c, t, maks), n, maks) };
  }
  function muat1(c, t, berat, besar, kecil, maks) { var s = besar; for (; s > kecil; s -= 0.5) { c.font = berat + ' ' + s + 'px ' + SANS; if (c.measureText(t).width <= maks) break; } c.font = berat + ' ' + s + 'px ' + SANS; }
  // posisi foto bisa diatur dari admin: img._atur = { x: -1..1 (geser kanan +), y: -1..1 (geser bawah +), z: 1..3 (perbesar) }
  function potongFoto(img, w, h, fy) {
    var a = img._atur || {}, z = Math.max(1, +a.z || 1), ax = Math.max(-1, Math.min(1, +a.x || 0)), ay = Math.max(-1, Math.min(1, +a.y || 0));
    var s = Math.max(w / img.width, h / img.height) * z, sw = w / s, sh = h / s;
    var fx = 0.5 - ax * 0.5, fyy = ay >= 0 ? fy * (1 - ay) : fy + (1 - fy) * (-ay);
    return [(img.width - sw) * fx, (img.height - sh) * fyy, sw, sh];
  }
  function cover(c, img, x, y, w, h) {
    var p = potongFoto(img, w, h, 0.3); c.drawImage(img, p[0], p[1], p[2], p[3], x, y, w, h);
  }
  function ikon(c, jenis, cx, cy, r) {
    c.save(); c.fillStyle = PJ.biru; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.strokeStyle = '#FFFFFF'; c.fillStyle = '#FFFFFF'; c.lineWidth = r * 0.11; c.lineCap = 'round'; c.lineJoin = 'round';
    var s = r * 0.5;
    if (jenis === 'tgl') {
      rr(c, cx - s, cy - s * 0.75, s * 2, s * 1.75, s * 0.2); c.stroke();
      c.beginPath(); c.moveTo(cx - s, cy - s * 0.25); c.lineTo(cx + s, cy - s * 0.25); c.stroke();
      c.beginPath(); c.moveTo(cx - s * 0.5, cy - s); c.lineTo(cx - s * 0.5, cy - s * 0.55); c.moveTo(cx + s * 0.5, cy - s); c.lineTo(cx + s * 0.5, cy - s * 0.55); c.stroke();
      for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) c.fillRect(cx - s * 0.62 + i * s * 0.5, cy + s * 0.08 + j * s * 0.38, s * 0.24, s * 0.22);
    } else if (jenis === 'jam') {
      c.beginPath(); c.arc(cx, cy, s * 0.95, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(cx, cy - s * 0.55); c.lineTo(cx, cy); c.lineTo(cx + s * 0.42, cy + s * 0.25); c.stroke();
    } else if (jenis === 'lokasi') {
      c.beginPath(); c.moveTo(cx, cy + s); c.bezierCurveTo(cx - s * 0.2, cy + s * 0.6, cx - s * 0.8, cy + s * 0.05, cx - s * 0.8, cy - s * 0.3);
      c.arc(cx, cy - s * 0.3, s * 0.8, Math.PI, 0); c.bezierCurveTo(cx + s * 0.8, cy + s * 0.05, cx + s * 0.2, cy + s * 0.6, cx, cy + s); c.stroke();
      c.beginPath(); c.arc(cx, cy - s * 0.3, s * 0.28, 0, 7); c.fill();
    } else if (jenis === 'telp') {
      c.save(); c.translate(cx, cy); c.rotate(-0.15);
      c.beginPath(); c.moveTo(-s * 0.7, -s * 0.8); c.quadraticCurveTo(-s * 0.95, -s * 0.2, -s * 0.35, s * 0.45); c.quadraticCurveTo(s * 0.25, s, s * 0.8, s * 0.75);
      c.lineTo(s * 0.85, s * 0.35); c.lineTo(s * 0.35, s * 0.15); c.lineTo(s * 0.12, s * 0.38); c.quadraticCurveTo(-s * 0.25, s * 0.15, -s * 0.38, -s * 0.15); c.lineTo(-s * 0.12, -s * 0.35); c.lineTo(-s * 0.32, -s * 0.85); c.closePath(); c.fill(); c.restore();
    } else if (jenis === 'dana') {
      rr(c, cx - s * 0.95, cy, s * 1.9, s * 0.9, s * 0.12); c.fill();
      var hx = cx, hy = cy - s * 0.25, hs = s * 0.55; c.beginPath();
      c.moveTo(hx, hy + hs * 0.55); c.bezierCurveTo(hx - hs * 1.3, hy - hs * 0.3, hx - hs * 0.55, hy - hs * 1.2, hx, hy - hs * 0.5); c.bezierCurveTo(hx + hs * 0.55, hy - hs * 1.2, hx + hs * 1.3, hy - hs * 0.3, hx, hy + hs * 0.55); c.fill();
    } else if (jenis === 'ig') {
      rr(c, cx - s * 0.8, cy - s * 0.8, s * 1.6, s * 1.6, s * 0.45); c.stroke(); c.beginPath(); c.arc(cx, cy, s * 0.38, 0, 7); c.stroke(); c.beginPath(); c.arc(cx + s * 0.45, cy - s * 0.45, s * 0.1, 0, 7); c.fill();
    } else if (jenis === 'web') {
      c.beginPath(); c.arc(cx, cy, s * 0.85, 0, 7); c.stroke(); c.beginPath(); c.ellipse(cx, cy, s * 0.38, s * 0.85, 0, 0, 7); c.stroke();
      c.beginPath(); c.moveTo(cx - s * 0.85, cy); c.lineTo(cx + s * 0.85, cy); c.stroke();
    }
    c.restore();
  }

  function gambar(c, W, H, d, A) {
    A = A || {}; d = d || {};
    var tall = H > 1600, pendek = H < 1440, cx = W / 2;
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#F4F8FB'; c.fillRect(0, 0, W, H);
    if (A.bg) cover(c, A.bg, 0, 0, W, H);
    var top = tall ? 150 : (pendek ? 46 : 56), L = 64;
    // kepala: logo + nama cetiya
    var lr = tall ? 74 : (pendek ? 58 : 64);
    c.save(); c.fillStyle = 'rgba(255,255,255,.92)'; c.shadowColor = 'rgba(27,75,110,.18)'; c.shadowBlur = 24; c.beginPath(); c.arc(L + lr, top + lr, lr, 0, 7); c.fill(); c.restore();
    if (A.logo) c.drawImage(A.logo, L + lr * 0.16, top + lr * 0.16, lr * 1.68, lr * 1.68);
    var nx = L + lr * 2 + 26, nm = (A.nama || 'Cetiya Cagadhamma').toUpperCase();
    var NS = pas(c, nm, function (s) { return '800 ' + s + 'px ' + SANS; }, W - nx - L, 1, tall ? 42 : 38, 24);
    c.fillStyle = PJ.biruT; c.font = '800 ' + NS.s + 'px ' + SANS; spasi(c, 1.5); c.fillText(NS.b[0], nx, top + lr - 4); spasi(c, 0);
    c.fillStyle = PJ.redup; c.font = '600 ' + (tall ? 22 : 20) + 'px ' + SANS; c.fillText(A.slogan || 'A Home for Learning and Practicing Dhamma', nx, top + lr + 30);
    var y = top + lr * 2 + (tall ? 70 : (pendek ? 34 : 44));
    // judul kegiatan
    var J = pas(c, (d.judul || 'Puja Bakti').toUpperCase(), function (s) { return '800 ' + s + 'px ' + SANS; }, W - L * 2, 2, tall ? 112 : (pendek ? 86 : 96), 50);
    c.fillStyle = PJ.biru; c.font = '800 ' + J.s + 'px ' + SANS; spasi(c, -1);
    J.b.forEach(function (b, i) { c.fillText(b, L - 4, y + J.s * 0.85 + i * J.s * 1.02); }); spasi(c, 0);
    y += J.b.length * J.s * 1.02 + (tall ? 30 : 16);
    c.fillStyle = PJ.zaitun; c.fillRect(L, y, 140, 8); y += tall ? 56 : (pendek ? 34 : 40);
    // tengah: tema kiri, foto + nama kanan
    var foto = d.foto, fr = foto ? (tall ? 195 : (pendek ? 150 : 178)) : 0, fx = W - L - fr, kolKiri = foto ? W - L * 2 - fr * 2 - 40 : W - L * 2;
    var midTop = y, temaH = 0, label = d.labelTema == null ? 'TEMA' : d.labelTema;
    if (d.tema) {
      var off = 0;
      if (label) { c.fillStyle = PJ.biru; c.font = '800 ' + (tall ? 26 : 22) + 'px ' + SANS; spasi(c, 4); c.fillText(label, L, y + 22); spasi(c, 0); off = 50; }
      var kecil = !!d.temaKecil, bt = kecil ? (tall ? 40 : 34) : (foto ? (tall ? 70 : (pendek ? 52 : 58)) : (tall ? 84 : (pendek ? 64 : 70)));
      var T = pas(c, d.tema, function (s) { return (kecil ? '700 ' : '800 ') + s + 'px ' + SANS; }, kolKiri, kecil ? (foto ? 7 : 4) : (foto ? 5 : 3), bt, kecil ? 24 : 32);
      c.fillStyle = kecil ? PJ.tinta : PJ.zaitun; c.font = (kecil ? '700 ' : '800 ') + T.s + 'px ' + SANS;
      var lh = T.s * (kecil ? 1.3 : 1.08);
      T.b.forEach(function (b, i) { c.fillText(b, L, y + off + T.s * 0.9 + i * lh); });
      temaH = off + T.b.length * lh;
    }
    // ukuran kartu info dihitung dulu, supaya sinopsis tahu sisa ruang
    var tempat = nilai(d, 'tempat');
    var baris = [
      ['tgl', 'HARI & TANGGAL', tglPanjang(d.tanggal) || '[Pilih tanggal]', ''],
      ['jam', 'WAKTU', d.jam || '[Jam]', ''],
      ['lokasi', 'LOKASI', tempat, d.patokan || ''],
      ['telp', 'KONTAK', nilai(d, 'kontak'), 'a.n ' + nilai(d, 'kontakNama')],
      ['dana', 'BERDANA MELALUI', nilai(d, 'rekening'), 'a.n ' + nilai(d, 'rekNama')]
    ];
    var footY = H - (tall ? 205 : (pendek ? 44 : 52)), cardB = footY - (tall ? 40 : 26), pad = tall ? 30 : 22;
    var ir = tall ? 34 : 29, vz = tall ? 34 : 29, sz = tall ? 25 : 22, lz = tall ? 19 : 17;
    var sel = [[0, 1], [2], [3, 4]];
    var tinggi = function (r) { return Math.max(ir * 2, lz + 8 + vz * 1.15 + (r[3] ? sz * 1.25 : 0)); };
    var rowH = sel.map(function (row) { return Math.max.apply(null, row.map(function (i) { return tinggi(baris[i]); })); });
    var gapR = tall ? 26 : (pendek ? 14 : 18), cardH = pad * 2 + rowH.reduce(function (a, b) { return a + b; }, 0) + gapR * (sel.length - 1);
    var cardIdeal = cardB - cardH, batasIsi = cardIdeal - (tall ? 44 : 24);

    // foto + nama (kanan)
    var nmH = 0, fotoBawah = midTop;
    if (foto) {
      var fcy = midTop + fr;
      c.save(); c.shadowColor = 'rgba(27,75,110,.30)'; c.shadowBlur = 40; c.shadowOffsetY = 14; c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(fx, fcy, fr + 10, 0, 7); c.fill(); c.restore();
      c.save(); c.beginPath(); c.arc(fx, fcy, fr, 0, 7); c.clip(); cover(c, foto, fx - fr, fcy - fr, fr * 2, fr * 2); c.restore();
      if (d.penceramah) {
        var P = pas(c, d.penceramah, function (s) { return '800 ' + s + 'px ' + SANS; }, fr * 2 + 60, 2, tall ? 37 : (pendek ? 28 : 32), 20);
        c.save(); c.shadowColor = 'rgba(255,255,255,.95)'; c.shadowBlur = 16; c.fillStyle = PJ.zaitun; c.font = '800 ' + P.s + 'px ' + SANS; c.textAlign = 'center';
        for (var rep = 0; rep < 2; rep++) P.b.forEach(function (b, i) { c.fillText(b, fx, fcy + fr + 22 + P.s + i * P.s * 1.15); });
        c.restore();
        nmH = 22 + P.b.length * P.s * 1.15 + 10;
      }
      fotoBawah = midTop + fr * 2 + nmH;
    }
    // blok "BERSAMA" (tanpa foto) disiapkan dulu agar sinopsis menyisakan tempat untuknya
    var P2 = null, bersamaH = 0;
    if (!foto && d.penceramah) {
      P2 = pas(c, d.penceramah, function (s) { return '800 ' + s + 'px ' + SANS; }, W - L * 2, 2, tall ? 44 : 38, 24);
      bersamaH = 34 + 34 + P2.b.length * P2.s * 1.12;
    }
    // sinopsis: mengalir di kolom kiri (samping foto), lalu melebar penuh di bawah foto
    var yTeks = midTop + temaH;
    if (d.sinopsis) {
      var ys = yTeks + (temaH ? (tall ? 30 : 20) : 0), yMaks = batasIsi - bersamaH, wS = kolKiri, wL = W - L * 2;
      var alir = function (s) {
        c.font = '500 ' + s + 'px ' + SANS; var lh = s * 1.42, out = [], yy = ys;
        String(d.sinopsis).split('\n').forEach(function (par, pi) {
          var kata = par.split(/\s+/).filter(Boolean), kini = '';
          var lebar = function () { return (foto && yy < fotoBawah) ? wS : wL; };
          kata.forEach(function (w) { var u = kini ? kini + ' ' + w : w; if (c.measureText(u).width <= lebar() || !kini) kini = u; else { out.push([kini, yy]); yy += lh; kini = w; } });
          if (kini) { out.push([kini, yy]); yy += lh; }
          if (pi >= 0) yy += s * 0.35;
        });
        return { s: s, lh: lh, b: out, akhir: yy };
      };
      var bs = tall ? 34 : (pendek ? 28 : 30), ks = tall ? 27 : (pendek ? 23 : 24), A1 = null;
      for (var s1 = bs; s1 >= ks; s1 -= 1) { A1 = alir(s1); if (A1.akhir <= yMaks) break; }
      // tetap kepanjangan di ukuran terkecil: potong dengan elipsis
      var tampil = A1.b.filter(function (r) { return r[1] + A1.s <= yMaks; });
      if (tampil.length < A1.b.length && tampil.length) { var t0 = tampil[tampil.length - 1]; c.font = '500 ' + A1.s + 'px ' + SANS; var tx0 = t0[0] + '…'; var wmax = (foto && t0[1] < fotoBawah) ? wS : wL; while (tx0.length > 1 && c.measureText(tx0).width > wmax) tx0 = tx0.replace(/\s*\S+…$/, '…'); t0[0] = tx0; }
      c.fillStyle = PJ.tinta; c.font = '500 ' + A1.s + 'px ' + SANS;
      tampil.forEach(function (r) { c.fillText(r[0], L, r[1] + A1.s * 0.95); });
      if (tampil.length) yTeks = tampil[tampil.length - 1][1] + A1.lh;
    }
    if (P2) {
      var o2 = (temaH || d.sinopsis) ? 34 : 0;
      c.fillStyle = PJ.biru; c.font = '700 ' + (tall ? 26 : 22) + 'px ' + SANS; spasi(c, 3); c.fillText('BERSAMA', L, yTeks + o2 + 22); spasi(c, 0);
      c.fillStyle = PJ.zaitun; c.font = '800 ' + P2.s + 'px ' + SANS; P2.b.forEach(function (b, i) { c.fillText(b, L, yTeks + o2 + 34 + P2.s + i * P2.s * 1.12); });
      yTeks += o2 + 34 + P2.b.length * P2.s * 1.12;
    }
    y = Math.max(yTeks, fotoBawah);
    var cardT = Math.max(y + (tall ? 50 : 26), cardIdeal);
    c.save(); c.fillStyle = 'rgba(255,255,255,.86)'; c.shadowColor = 'rgba(27,75,110,.16)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, L - 10, cardT, W - L * 2 + 20, cardH, 30); c.fill(); c.restore();
    var ry = cardT + pad, cw = W - L * 2 - pad * 2 + 20;
    sel.forEach(function (row, ri) {
      var lebarK = row.length === 2 ? [(cw - 24) * 0.57, (cw - 24) * 0.43] : [cw];
      row.forEach(function (i, k) {
        var colW = lebarK[k], r = baris[i], x = L - 10 + pad + (k ? lebarK[0] + 24 : 0), h = rowH[ri], tx = x + ir * 2 + 22, tw = colW - ir * 2 - 22;
        ikon(c, r[0], x + ir, ry + h / 2, ir);
        var ty = ry + (h - (lz + 8 + vz * 1.15 + (r[3] ? sz * 1.25 : 0))) / 2;
        c.fillStyle = PJ.biru; c.font = '800 ' + lz + 'px ' + SANS; spasi(c, 2.5); c.fillText(r[1], tx, ty + lz * 0.85); spasi(c, 0);
        muat1(c, r[2], '700', vz, 18, tw); c.fillStyle = PJ.tinta; c.fillText(r[2], tx, ty + lz + 8 + vz * 0.88);
        if (r[3]) { muat1(c, r[3], '600', sz, 15, tw); c.fillStyle = PJ.redup; c.fillText(r[3], tx, ty + lz + 8 + vz * 1.15 + sz * 0.95); }
      });
      ry += rowH[ri] + gapR;
    });
    // kaki kecil
    var fz = tall ? 22 : 20, t1 = '@' + BAWAAN.ig, t2 = BAWAAN.web;
    c.font = '700 ' + fz + 'px ' + SANS; var w1 = c.measureText(t1).width, w2 = c.measureText(t2).width, gi = fz * 1.6, sep = 34;
    var fx0 = cx - (gi + w1 + sep + gi + w2) / 2;
    ikon(c, 'ig', fx0 + gi * 0.42, footY, gi * 0.42); c.fillStyle = PJ.biruT; c.fillText(t1, fx0 + gi, footY + fz * 0.36);
    var x2 = fx0 + gi + w1 + sep; ikon(c, 'web', x2 + gi * 0.42, footY, gi * 0.42); c.fillText(t2, x2 + gi, footY + fz * 0.36);
  }

  // Caption tanpa tautan apa pun (agar WhatsApp tidak memunculkan pratinjau link)
  function caption(d, A) {
    A = A || {}; d = d || {};
    var s = [], judul = d.judul || 'Puja Bakti', tempat = nilai(d, 'tempat'), tg = tglPanjang(d.tanggal);
    s.push('🙏 Namo Buddhaya, Saudara se-Dhamma!', '');
    s.push('Mari hadir dalam ' + judul + ' di ' + tempat + '.', '');
    if (d.tema && !d.temaKecil) s.push('📖 Tema: “' + d.tema + '”');
    if (tg) s.push('🗓️ ' + tg);
    if (d.jam) s.push('⏰ ' + d.jam);
    if (d.penceramah) s.push('🎙️ Bersama: ' + d.penceramah);
    s.push('📍 ' + tempat + (d.patokan ? ' (' + d.patokan + ')' : ''));
    if (d.tema && d.temaKecil) s.push('', d.tema);
    if (d.sinopsis) s.push('', String(d.sinopsis).trim());
    s.push('', 'Ajak keluarga dan sahabat untuk bersama-sama mendengarkan Dhamma dan menanam kebajikan.', '');
    s.push('📞 Informasi: ' + nilai(d, 'kontak') + ' (' + nilai(d, 'kontakNama') + ')');
    s.push('🪷 Berdana melalui ' + nilai(d, 'rekening') + ' a.n ' + nilai(d, 'rekNama'));
    s.push('', 'Sabbe sattā bhavantu sukhitattā 🙏', 'Instagram: @' + BAWAAN.ig, '', '#CetiyaCagadhamma #PujaBakti #Buddhis');
    return s.join('\n').replace(/https?:\/\/\S+/g, '').replace(/\b[\w-]+(\.[\w-]+)+\/\S*/g, '').replace(/\n{3,}/g, '\n\n');
  }

  window.PosterPuja = { gambar: gambar, caption: caption, BAWAAN: BAWAAN, JUDUL: JUDUL, latar: 'poster-pujabakti-bg.jpg' };
})();
