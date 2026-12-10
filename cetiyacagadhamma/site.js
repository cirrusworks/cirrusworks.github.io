/* Cetiya Cagadhamma — menyusun menu, isi halaman, dan kaki halaman dari data.js */
(function () {
  'use strict';
  var D = window.CETIYA || {};
  var tag = document.currentScript, B = (tag && tag.getAttribute('data-base')) || './';
  var HAL = document.body.getAttribute('data-page') || 'beranda';

  var MENU = [
    ['beranda', 'Beranda', ''],
    ['profil', 'Profil', 'profil/', 'tentang'],
    ['visi-misi', 'Visi & Misi', 'visi-misi/', 'tentang'],
    ['struktur', 'Struktur', 'struktur/', 'tentang'],
    ['agenda', 'Agenda', 'agenda/'],
    ['artikel', 'Artikel', 'artikel/'],
    ['paritta', 'Paritta', 'paritta/'],
    ['laporan-dana', 'Laporan Dana', 'laporan-dana/'],
    ['donasi', 'Donasi', 'donasi/'],
  ];
  var IK = {
    profil: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/>',
    'visi-misi': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    struktur: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    donasi: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    'laporan-dana': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    bagi: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    unduh: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    kunci: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    artikel: '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6M9 18h4"/>',
    paritta: '<path d="M4 5a2 2 0 0 1 2-2h5v17H6a2 2 0 0 0-2 2zM20 5a2 2 0 0 0-2-2h-5v17h5a2 2 0 0 1 2 2z"/>',
    jam: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    wa: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.6L3 21z"/>',
    salin: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IK[k] || '') + '</svg>'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // teks dalam [ ... ] ditandai sebagai contoh yang perlu diganti
  function polos(s) { return String(s == null ? '' : s).replace(/\[([^\]]*)\]/g, '$1'); }
  function t(s) { return esc(s).replace(/\[([^\]]*)\]/g, '$1'); }
  function rp(n) { return 'Rp ' + Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function $(s) { return document.querySelector(s); }
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function bulan(s) { var p = String(s).split('-'); return BLN[+p[1] - 1] + ' ' + p[0]; }
  // berkas: id Google Drive (dari admin) atau nama file di folder website
  function driveId(v) { return /^[\w-]{25,}$/.test(String(v || '')); }
  function gambar(v, w) { return driveId(v) ? 'https://drive.google.com/thumbnail?id=' + v + '&sz=w' + (w || 1000) : B + v; }
  function berkasUrl(v) { return driveId(v) ? 'https://drive.google.com/file/d/' + v + '/view' : B + v; }
  function ytId(u) { var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; }
  function waLink(pesan) { return D.whatsapp ? 'https://wa.me/' + D.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(pesan) : ''; }

  /* ---------- header & footer ---------- */
  function link(m) { return '<a href="' + B + m[2] + '" class="' + (m[0] === HAL ? 'on ' : '') + (m[0] === 'donasi' ? 'don' : '') + '"' + (m[0] === HAL ? ' aria-current="page"' : '') + '>' + m[1] + '</a>'; }
  function menuHTML() {
    var out = '', grupDone = false;
    MENU.forEach(function (m) {
      if (m[3] !== 'tentang') { out += link(m); return; }
      if (grupDone) return; grupDone = true;
      var anak = MENU.filter(function (x) { return x[3] === 'tentang'; }), aktif = anak.some(function (x) { return x[0] === HAL; });
      out += '<div class="grup"><button type="button" class="' + (aktif ? 'on' : '') + '" aria-expanded="false">Tentang Kami<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button><div class="sub">' + anak.map(link).join('') + '</div></div>';
    });
    return out;
  }
  var head = document.createElement('header'); head.className = 'top';
  head.innerHTML = '<div class="wrap"><a class="brand" href="' + B + '"><img src="' + B + 'logo-cetiya-icon.png" alt=""><span><b>' + esc(D.nama) + '</b><small>' + esc(D.slogan) + '</small></span></a>' +
    '<button class="burger" type="button" aria-label="Buka menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<nav class="nav" aria-label="Menu utama">' + menuHTML() + '</nav></div>';
  document.body.insertBefore(head, document.body.firstChild);
  var nav = head.querySelector('.nav'), bg = head.querySelector('.burger');
  bg.addEventListener('click', function () { var b = nav.classList.toggle('buka'); bg.setAttribute('aria-expanded', String(b)); });
  var grup = head.querySelector('.grup');
  if (grup) {
    var gb = grup.querySelector('button');
    gb.addEventListener('click', function (e) { e.stopPropagation(); var b = grup.classList.toggle('buka'); gb.setAttribute('aria-expanded', String(b)); });
    document.addEventListener('click', function (e) { if (!grup.contains(e.target)) { grup.classList.remove('buka'); gb.setAttribute('aria-expanded', 'false'); } });
  }

  function buatKaki() {
  var lama = document.querySelector('footer.kaki'); if (lama) lama.remove();
  var sos = [];
  if (D.whatsapp) sos.push('<a href="' + waLink('Namo Buddhaya, saya ingin bertanya tentang ' + D.nama + '.') + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (D.instagram) sos.push('<a href="https://instagram.com/' + esc(D.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
  if (D.email) sos.push('<a href="mailto:' + esc(D.email) + '">Email</a>');
  var foot = document.createElement('footer'); foot.className = 'kaki';
  foot.innerHTML = '<div class="wrap"><span>© ' + new Date().getFullYear() + ' ' + esc(D.nama) + ' · Sabbe sattā bhavantu sukhitattā</span><span class="sos">' + sos.join('') + '<a href="https://cirrusworks.my.id/" target="_blank" rel="noopener">Dibuat oleh Cirrus Works</a><a class="gembok" href="' + B + 'admin/" aria-label="Admin" title="Admin">' + svg('kunci') + '</a></span></div>';
  var wmEl = document.querySelector('.wm'); wmEl ? document.body.insertBefore(foot, wmEl) : document.body.appendChild(foot);
  }
  buatKaki();

  /* ---------- watermark diagonal berulang ---------- */
  if (D.watermark) {
    var w = 920, h = 240, tx = esc(D.watermark);
    var tt = function (x, y) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="30" font-weight="800" letter-spacing="1.5" fill="#8E3200">' + tx + '</text>'; };
    var sv = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '">' + tt(w / 2, h / 4) + tt(0, h * 3 / 4) + tt(w, h * 3 / 4) + '</svg>';
    var wm = document.createElement('div'); wm.className = 'wm'; wm.setAttribute('aria-hidden', 'true');
    var lap = document.createElement('i');
    lap.style.backgroundImage = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sv) + '")';
    wm.appendChild(lap); document.body.appendChild(wm);
  }

  /* ---------- Bagikan agenda: gambar 1080 × 1350 ---------- */
  function bungkus(ctx, teks, maks) {
    var kata = String(teks).split(/\s+/), baris = [], kini = '';
    kata.forEach(function (w) { var c = kini ? kini + ' ' + w : w; if (ctx.measureText(c).width <= maks || !kini) kini = c; else { baris.push(kini); kini = w; } });
    if (kini) baris.push(kini); return baris;
  }
  function potong(baris, n) { if (baris.length <= n) return baris; var b = baris.slice(0, n); b[n - 1] = b[n - 1].replace(/\s*\S*$/, '') + '…'; return b; }
  function ikonKanvas(ctx, jenis, x, y) {
    ctx.save(); ctx.strokeStyle = '#8E3200'; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    if (jenis === 'tgl') { ctx.rect(x, y + 4, 30, 26); ctx.moveTo(x, y + 13); ctx.lineTo(x + 30, y + 13); ctx.moveTo(x + 8, y); ctx.lineTo(x + 8, y + 7); ctx.moveTo(x + 22, y); ctx.lineTo(x + 22, y + 7); }
    else if (jenis === 'jam') { ctx.arc(x + 15, y + 16, 14, 0, 7); ctx.moveTo(x + 15, y + 8); ctx.lineTo(x + 15, y + 16); ctx.lineTo(x + 21, y + 20); }
    else if (jenis === 'org') { ctx.arc(x + 15, y + 9, 8, 0, 7); ctx.moveTo(x + 1, y + 32); ctx.bezierCurveTo(x + 1, y + 17, x + 29, y + 17, x + 29, y + 32); }
    else { ctx.moveTo(x + 15, y + 31); ctx.bezierCurveTo(x - 6, y + 12, x + 1, y - 2, x + 15, y); ctx.bezierCurveTo(x + 29, y - 2, x + 36, y + 12, x + 15, y + 31); ctx.moveTo(x + 20, y + 12); ctx.arc(x + 15, y + 12, 5, 0, 7); }
    ctx.stroke(); ctx.restore();
  }
  function muatFoto(k) {
    if (!k.foto) return Promise.resolve(null);
    var src = driveId(k.foto)
      ? (D.api ? fetch(D.api + '?fn=foto&id=' + encodeURIComponent(k.foto)).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw 0; var d = JSON.parse(j.data); return 'data:' + d.mime + ';base64,' + d.b64; }) : Promise.reject())
      : Promise.resolve(B + k.foto);
    return src.then(function (s) { return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = s; }); }).catch(function () { return null; });
  }
  function gambarAgenda(k, lengkap) {
    var W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d'), d = new Date(k.tanggal + 'T00:00:00'), P = 90;
    var serif = '"Lora", Georgia, serif', sans = '"Plus Jakarta Sans", Arial, sans-serif';
    return Promise.all([
      document.fonts ? Promise.race([Promise.all(['600 60px "Lora"', '700 30px "Plus Jakarta Sans"', '500 30px "Plus Jakarta Sans"', '800 30px "Plus Jakarta Sans"', '700 30px "Cinzel"'].map(function (f) { return document.fonts.load(f); })), new Promise(function (r) { setTimeout(r, 2500); })]) : null,
      new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = B + 'logo-cetiya-icon.png'; }),
      muatFoto(k),
    ]).then(function (r) {
      var logo = r[1], foto = r[2];
      // latar
      ctx.fillStyle = '#FFFAF2'; ctx.fillRect(0, 0, W, H);
      var g = ctx.createRadialGradient(W - 120, 160, 20, W - 120, 160, 620); g.addColorStop(0, 'rgba(255,203,82,.75)'); g.addColorStop(1, 'rgba(255,203,82,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var g2 = ctx.createRadialGradient(60, H - 80, 10, 60, H - 80, 520); g2.addColorStop(0, 'rgba(255,95,95,.18)'); g2.addColorStop(1, 'rgba(255,95,95,0)');
      ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#8E3200'; ctx.fillRect(0, 0, W, 14);
      // kepala
      if (logo) ctx.drawImage(logo, P, 70, 96, 96);
      ctx.fillStyle = '#8E3200'; ctx.font = '700 38px "Cinzel", Georgia, serif'; ctx.textBaseline = 'alphabetic';
      ctx.fillText(D.nama || 'Cetiya Cagadhamma', P + 118, 118);
      ctx.fillStyle = '#7A6656'; ctx.font = '500 22px ' + sans; ctx.fillText(D.slogan || '', P + 120, 152);
      // label + tanggal besar
      var y = 260;
      ctx.font = '800 24px ' + sans; var kat = String(k.kategori || 'Agenda').toUpperCase();
      if ('letterSpacing' in ctx) ctx.letterSpacing = '3px';
      var kw = ctx.measureText(kat).width + 44;
      ctx.fillStyle = '#5E9420'; rr(ctx, P, y - 34, kw, 50, 25); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillText(kat, P + 22, y);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      // kotak tanggal
      var bx = W - P - 190, by = 200;
      ctx.save(); ctx.shadowColor = 'rgba(94,40,0,.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
      ctx.fillStyle = '#fff'; rr(ctx, bx, by, 190, 210, 26); ctx.fill(); ctx.restore();
      ctx.save(); rr(ctx, bx, by, 190, 210, 26); ctx.clip(); ctx.fillStyle = '#8E3200'; ctx.fillRect(bx, by, 190, 56); ctx.restore();
      ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.font = '800 26px ' + sans; ctx.fillText(BLN[d.getMonth()].toUpperCase().slice(0, 3), bx + 95, by + 38);
      ctx.fillStyle = '#5C2000'; ctx.font = '600 92px ' + serif; ctx.fillText(String(d.getDate()), bx + 95, by + 148);
      ctx.fillStyle = '#7A6656'; ctx.font = '700 24px ' + sans; ctx.fillText(String(d.getFullYear()), bx + 95, by + 188);
      ctx.textAlign = 'left';
      // judul
      y = 330;
      var size = 74, baris;
      for (; size >= 46; size -= 4) { ctx.font = '600 ' + size + 'px ' + serif; baris = bungkus(ctx, polos(k.judul), W - P * 2 - 230); if (baris.length <= 3) break; }
      baris = potong(baris, 4);
      ctx.fillStyle = '#5C2000';
      baris.forEach(function (b) { y += size * 1.18; ctx.fillText(b, P, y); });
      y = Math.max(y + 34, by + 250);
      ctx.fillStyle = '#FFCB52'; ctx.fillRect(P, y, 120, 6); y += 64;
      // info
      var info = [['tgl', lengkap(d)]]; if (k.jam) info.push(['jam', k.jam]); if (k.tempat) info.push(['pin', k.tempat]);
      if (k.penceramah && !foto) info.push(['org', k.penceramah]);
      ctx.font = '700 34px ' + sans;
      info.forEach(function (x) {
        ikonKanvas(ctx, x[0], P, y - 28);
        var bs = potong(bungkus(ctx, polos(x[1]), W - P * 2 - 60), 2);
        ctx.fillStyle = '#2E1A0E'; bs.forEach(function (b, i) { ctx.fillText(b, P + 56, y + i * 44); });
        y += 44 * bs.length + 26;
      });
      // foto penceramah
      if (foto) {
        var r0 = 72, cx = P + r0, cy = y + r0 - 4;
        ctx.save(); ctx.shadowColor = 'rgba(94,40,0,.25)'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(cx, cy, r0 + 7, 0, 7); ctx.fillStyle = '#FFCB52'; ctx.fill(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r0, 0, 7); ctx.clip();
        var sc = Math.max(2 * r0 / foto.width, 2 * r0 / foto.height), sw = 2 * r0 / sc, sh = 2 * r0 / sc;
        ctx.drawImage(foto, (foto.width - sw) / 2, Math.max(0, (foto.height - sh) * 0.35), sw, sh, cx - r0, cy - r0, 2 * r0, 2 * r0); ctx.restore();
        ctx.fillStyle = '#7A6656'; ctx.font = '800 22px ' + sans; if ('letterSpacing' in ctx) ctx.letterSpacing = '4px'; ctx.fillText('PENCERAMAH', P + 2 * r0 + 34, cy - 10); if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
        ctx.fillStyle = '#2E1A0E'; ctx.font = '800 36px ' + sans;
        potong(bungkus(ctx, k.penceramah || '', W - P * 2 - 2 * r0 - 40), 2).forEach(function (b, i) { ctx.fillText(b, P + 2 * r0 + 34, cy + 34 + i * 42); });
        y += 2 * r0 + 30;
      }
      // keterangan
      if (k.keterangan) {
        y += 18; ctx.font = '500 31px ' + sans; ctx.fillStyle = '#5A4636';
        var sisa = Math.max(2, Math.floor((H - 250 - y) / 46));
        potong(bungkus(ctx, polos(k.keterangan), W - P * 2), sisa).forEach(function (b) { ctx.fillText(b, P, y); y += 46; });
      }
      // kaki
      ctx.fillStyle = '#8E3200'; ctx.fillRect(0, H - 150, W, 150);
      ctx.fillStyle = '#fff'; ctx.font = '800 30px ' + sans; ctx.fillText('Mari hadir dan berbuat kebajikan bersama', P, H - 88);
      var kontak = [];
      if (D.whatsapp) kontak.push('WA ' + String(D.whatsapp).replace(/^62/, '0'));
      if (D.instagram) kontak.push('@' + D.instagram);
      kontak.push(location.host + location.pathname.replace(/agenda\/.*$/, '').replace(/\/$/, ''));
      ctx.fillStyle = '#FFE7B0'; ctx.font = '500 24px ' + sans; ctx.fillText(kontak.join('  ·  '), P, H - 48);
      return cv;
    });
  }
  function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function bagikanAgenda(k, lengkap) {
    var m = document.createElement('div'); m.className = 'modal-bg';
    m.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-label="Bagikan agenda"><div class="modal-hd"><b>Bagikan Agenda</b><button type="button" class="tutup" aria-label="Tutup">✕</button></div>' +
      '<div class="prev"><div class="memuat"><span class="spin"></span>Menyiapkan gambar …</div></div><div class="modal-btn"></div></div>';
    document.body.appendChild(m); document.body.style.overflow = 'hidden';
    var tutup = function () { m.remove(); document.body.style.overflow = ''; };
    m.addEventListener('click', function (e) { if (e.target === m || e.target.closest('.tutup')) tutup(); });
    var nama = 'agenda-' + String(k.judul).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '.png';
    gambarAgenda(k, lengkap).then(function (cv) {
      cv.toBlob(function (blob) {
        var url = URL.createObjectURL(blob), file = new File([blob], nama, { type: 'image/png' });
        m.querySelector('.prev').innerHTML = '<img src="' + url + '" alt="Gambar agenda">';
        var bisa = navigator.canShare && navigator.canShare({ files: [file] });
        m.querySelector('.modal-btn').innerHTML = (bisa ? '<button type="button" class="btn btn-1" data-x="share">' + svg('bagi') + 'Bagikan</button>' : '') +
          '<a class="btn ' + (bisa ? 'btn-2' : 'btn-1') + '" href="' + url + '" download="' + nama + '">' + svg('unduh') + 'Unduh Gambar</a>';
        var sb = m.querySelector('[data-x="share"]');
        if (sb) sb.addEventListener('click', function () { navigator.share({ files: [file], title: k.judul, text: k.judul + ' — ' + lengkap(new Date(k.tanggal + 'T00:00:00')) }).catch(function () { }); });
      }, 'image/png');
    });
  }

  /* ---------- isi tiap halaman ---------- */
  var isi = $('#isi'); if (!isi) return;

  /* ---------- muat data dari Google Sheet (bila api diisi di data.js) ---------- */
  function gabung(d) {
    var k = d.konten || {};
    Object.keys(k).forEach(function (x) { D[x] = k[x]; });
    D.struktur = d.struktur || []; D.artikel = d.artikel || []; D.agenda = d.agenda || [];
    D.dana = d.dana || []; D.lampiran = d.lampiran || []; D.CONTOH = false;
    var bb = document.querySelector('.brand b'), bs = document.querySelector('.brand small');
    if (bb) bb.textContent = D.nama; if (bs) bs.textContent = D.slogan;
    buatKaki();
  }
  function muat(lanjut) {
    if (!D.api) { lanjut(); return; }
    var KEY = 'cetiya_publik', c = null;
    try { c = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) { c = null; }
    if (c && Date.now() - c.t < 3 * 60 * 1000) { gabung(c.d); lanjut(); return; }
    var sambut = $('#sambut'); if (sambut) sambut.innerHTML = '&nbsp;';
    isi.innerHTML = '<div class="memuat"><span class="spin"></span>Memuat …</div>';
    fetch(D.api + '?fn=publik').then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) throw new Error(j.error);
      var d = JSON.parse(j.data);
      try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: d })); } catch (e) { }
      gabung(d); isi.innerHTML = ''; lanjut();
    }).catch(function () {
      if (c) { gabung(c.d); isi.innerHTML = ''; lanjut(); return; }
      isi.innerHTML = '<div class="kosong">' + svg('artikel') + '<h2>Data belum dapat dimuat</h2><p>Periksa koneksi internet lalu muat ulang halaman.</p></div>';
    });
  }
  var R = {
    beranda: function () {
      $('#sambut').innerHTML = t(D.sambutan);
      var ket = { profil: 'Sejarah, kegiatan, dan jadwal', 'visi-misi': 'Arah dan tujuan kami', struktur: 'Pengurus periode ini', agenda: 'Acara yang akan datang', artikel: 'Bacaan dan renungan Dhamma', paritta: 'Kumpulan paritta', 'laporan-dana': 'Transparansi keuangan', donasi: 'Dukung kegiatan Dhamma' };
      var warna = { profil: ['#FFF3D6', '#8E3200'], 'visi-misi': ['#EEF6E4', '#4F7F17'], struktur: ['#FFE9E2', '#C2410C'], agenda: ['#F3E8FF', '#7A3DB8'], artikel: ['#E6F6F4', '#0F7A6C'], paritta: ['#FFF0E0', '#B4541A'], 'laporan-dana': ['#E8F1FF', '#2B5BB5'], donasi: ['#FFE5E5', '#D93A3A'] };
      isi.innerHTML = MENU.slice(1).map(function (m, i) {
        return '<a class="muncul" style="animation-delay:' + (i * 60) + 'ms" href="' + B + m[2] + '"><span class="ik" style="background:' + warna[m[0]][0] + ';color:' + warna[m[0]][1] + '">' + svg(m[0]) + '</span><b>' + m[1] + '</b><small>' + ket[m[0]] + '</small></a>';
      }).join('');
    },
    profil: function () {
      var info = (D.infoSingkat || []).concat([['Alamat', D.alamat]]);
      isi.innerHTML = '<div class="grid2"><div class="kartu muncul"><h2>Tentang Kami</h2>' + (D.profil || []).map(function (p) { return '<p class="isian">' + t(p) + '</p>'; }).join('') +
        '<ul class="daftar">' + info.map(function (r) { return '<li><span>' + esc(r[0]) + '</span><b>' + t(r[1]) + '</b></li>'; }).join('') + '</ul>' +
        (D.linkMaps ? '<p style="margin:16px 0 0"><a class="btn btn-2" href="' + esc(D.linkMaps) + '" target="_blank" rel="noopener">Buka di Google Maps</a></p>' : '') + '</div>' +
        '<div class="kartu muncul" style="animation-delay:80ms"><h2>Jadwal Kegiatan</h2><ul class="daftar">' + (D.jadwal || []).map(function (r) { return '<li><span>' + esc(r[0]) + '</span><b>' + t(r[1]) + '</b></li>'; }).join('') + '</ul>' +
        (D.whatsapp ? '<p style="margin:18px 0 0"><a class="btn btn-wa" href="' + waLink('Namo Buddhaya, saya ingin mengikuti kegiatan di ' + D.nama + '.') + '" target="_blank" rel="noopener">' + svg('wa') + 'Tanya Jadwal</a></p>' : '') + '</div></div>';
    },
    'visi-misi': function () {
      isi.innerHTML = '<div class="kartu visi muncul"><span class="kicker">Visi</span><blockquote>' + t(D.visi) + '</blockquote></div>' +
        '<div class="grid2" style="margin-top:22px"><div class="kartu muncul" style="animation-delay:80ms"><h2>Misi</h2><ol class="misi">' + (D.misi || []).map(function (m) { return '<li><span>' + t(m) + '</span></li>'; }).join('') + '</ol></div>' +
        '<div class="kartu muncul" style="animation-delay:140ms"><h2>Nilai yang Kami Jaga</h2><div class="nilai">' + (D.nilai || []).map(function (n) { return '<div><b>' + esc(n[0]) + '</b><span>' + esc(n[1]) + '</span></div>'; }).join('') + '</div></div></div>';
    },
    struktur: function () {
      var tk = {}; (D.struktur || []).forEach(function (s) { (tk[s.tingkat] = tk[s.tingkat] || []).push(s); });
      var ini = function (n) { var w = String(n).replace(/[\[\]]/g, '').trim().split(/\s+/); return esc(((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase()); };
      $('#periode').innerHTML = 'Susunan pengurus periode ' + t(D.periode) + '.';
      isi.innerHTML = '<div class="bagan">' + Object.keys(tk).sort(function (a, b) { return a - b; }).map(function (k, i) {
        return '<div class="tingkat t' + k + ' muncul" style="animation-delay:' + (i * 90) + 'ms">' + tk[k].map(function (s) {
          return '<div class="org"><div class="av">' + (s.foto ? '<img src="' + esc(gambar(s.foto, 300)) + '" alt="" loading="lazy">' : ini(s.nama)) + '</div><small>' + esc(s.jabatan) + '</small><b>' + t(s.nama) + '</b></div>';
        }).join('') + '</div>';
      }).join('') + '</div>';
    },
    donasi: function () {
      var rek = (D.rekening || []).map(function (r, i) {
        return '<div class="rek"><span class="bank">' + esc(String(r.bank).replace(/[\[\]]/g, '').slice(0, 4).toUpperCase() || 'BANK') + '</span><div><small>' + t(r.bank) + '</small><span class="no">' + t(r.nomor) + '</span><small>a.n. ' + t(r.atasNama) + '</small></div>' +
          '<button type="button" data-salin="' + esc(String(r.nomor).replace(/\D/g, '')) + '">Salin</button></div>';
      }).join('');
      var wa = waLink('Namo Buddhaya, saya sudah berdana ke ' + D.nama + ' sebesar Rp ... untuk ...');
      isi.innerHTML = '<div class="grid2"><div class="kartu muncul"><h2>Rekening Dana</h2>' + rek +
        (D.qris ? '<p class="isian" style="margin:14px 0 4px">Atau pindai QRIS:</p><img class="qris" src="' + B + esc(D.qris) + '" alt="QRIS ' + esc(D.nama) + '">' : '') +
        (wa ? '<p style="margin:16px 0 0"><a class="btn btn-wa" href="' + wa + '" target="_blank" rel="noopener">' + svg('wa') + 'Konfirmasi Donasi</a></p>' : '') +
        '<div class="anumodana">Setiap dana yang masuk dicatat dan dilaporkan secara terbuka di halaman <a href="' + B + 'laporan-dana/">Laporan Dana</a>. Anumodana atas kebajikan Anda. 🙏</div></div>' +
        '<div class="kartu muncul" style="animation-delay:80ms"><h2>Dana Digunakan Untuk</h2><div class="tujuan">' + (D.tujuanDonasi || []).map(function (x) { return '<div><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></div></div>';
      isi.addEventListener('click', function (e) {
        var b = e.target.closest('[data-salin]'); if (!b) return;
        var v = b.getAttribute('data-salin'), ok = function () { b.textContent = 'Tersalin ✓'; setTimeout(function () { b.textContent = 'Salin'; }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(v).then(ok, ok); else ok();
      });
    },
    'laporan-dana': function () {
      var mulai = D.danaMulai || '', selesai = D.danaSelesai || '';
      var dalam = function (x) { return (!mulai || x.tanggal >= mulai) && (!selesai || x.tanggal <= selesai); };
      var DN = (D.dana || []).filter(dalam).sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
      var M = DN.filter(function (x) { return x.jenis === 'Masuk'; }), K = DN.filter(function (x) { return x.jenis === 'Keluar'; });
      var jml = function (a) { return a.reduce(function (s, x) { return s + (+x.nominal || 0); }, 0); };
      var tin = jml(M), tout = jml(K), sisa = tin - tout;
      var tg = function (s) { var d = new Date(s + 'T00:00:00'); return d.getDate() + ' ' + BLN[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear(); };
      var ket = [];
      if (D.danaPeriode) ket.push('periode <b>' + t(D.danaPeriode) + '</b>');
      if (D.danaKeperluan) ket.push('untuk keperluan <b>' + t(D.danaKeperluan) + '</b>');
      $('#periode').textContent = 'Laporan pemasukan dan pengeluaran dana secara terbuka.';
      var tabel = function (rows, jenis) {
        if (!rows.length) return '<p class="ket-kosong">Belum ada dana ' + jenis.toLowerCase() + '.</p>';
        return '<div class="tbl-wrap"><table class="tabel"><thead><tr><th>Tanggal</th><th>' + (jenis === 'Masuk' ? 'Donatur' : 'Keterangan') + '</th><th class="n">Nominal</th></tr></thead><tbody>' +
          rows.map(function (r, i) { return '<tr' + (i >= 10 ? ' class="lebih" hidden' : '') + '><td class="tgl-c">' + tg(r.tanggal) + '</td><td>' + esc(jenis === 'Masuk' ? (r.nama || 'Hamba Dhamma') : r.keterangan) + (jenis === 'Masuk' && r.keterangan ? '<div class="ket">' + esc(r.keterangan) + '</div>' : '') + '</td><td class="n" style="color:' + (jenis === 'Masuk' ? '#4F7F17' : '#D93A3A') + '">' + rp(r.nominal) + '</td></tr>'; }).join('') +
          '</tbody></table></div>' + (rows.length > 10 ? '<button type="button" class="btn btn-2 kecil semua">Tampilkan semua (' + rows.length + ')</button>' : '');
      };
      var LP = D.lampiran || [];
      isi.innerHTML = (D.CONTOH ? '<div class="contoh"><b>Contoh tampilan.</b> Angka di bawah belum data asli.</div>' : '') +
        '<div class="terkumpul muncul"><small>Total Dana Terkumpul</small><b>' + rp(tin) + '</b>' + (ket.length ? '<p>' + ket.join(' ') + '</p>' : '') + '</div>' +
        '<div class="ring muncul"><div class="in"><small>Dana Masuk</small><b>' + rp(tin) + '</b></div><div class="out"><small>Dana Keluar</small><b>' + rp(tout) + '</b></div><div class="sal"><small>Sisa Dana</small><b>' + (sisa < 0 ? '−' : '') + rp(sisa) + '</b></div></div>' +
        '<div class="grid-dana"><section class="kartu muncul"><h2>Dana Masuk</h2>' + tabel(M, 'Masuk') + '</section><section class="kartu muncul" style="animation-delay:80ms"><h2>Dana Keluar</h2>' + tabel(K, 'Keluar') + '</section></div>' +
        '<section class="kartu muncul" style="margin-top:22px"><h2>Pertanggungjawaban Dana</h2>' + (LP.length ? '<div class="lamp">' + LP.map(function (x) {
          var pdf = /pdf/.test(x.mime || '') || /\.pdf$/i.test(x.file || '');
          return '<a class="lp" href="' + esc(berkasUrl(x.file)) + '" target="_blank" rel="noopener">' + (pdf ? '<span class="lp-pdf">PDF</span>' : '<img src="' + esc(gambar(x.file, 500)) + '" alt="" loading="lazy">') + '<b>' + esc(x.judul) + '</b><small>' + tg(x.tanggal) + '</small></a>';
        }).join('') + '</div>' : '<p class="ket-kosong">Dokumen pertanggungjawaban akan ditampilkan di sini.</p>') + '</section>';
      isi.addEventListener('click', function (e) {
        var b = e.target.closest('.semua'); if (!b) return;
        b.parentNode.querySelectorAll('tr.lebih').forEach(function (r) { r.hidden = false; }); b.remove();
      });
    },
    agenda: function () {
      var hari = new Date(); hari.setHours(0, 0, 0, 0);
      var HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      var K = (D.agenda || []).filter(function (k) { return new Date(k.tanggal + 'T00:00:00') >= hari; })
        .sort(function (a, b) { return a.tanggal < b.tanggal ? -1 : 1; });
      if (!K.length) { isi.innerHTML = '<div class="kosong muncul">' + svg('agenda') + '<h2>Belum Ada Agenda Terjadwal</h2><p>Agenda berikutnya akan diumumkan di halaman ini.</p></div>'; return; }
      var lengkap = function (d) { return HR[d.getDay()] + ', ' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); };
      isi.innerHTML = '<div class="acara">' + K.map(function (k, i) {
        var d = new Date(k.tanggal + 'T00:00:00');
        var wa = waLink('Namo Buddhaya, saya ingin mendaftar/bertanya tentang agenda "' + k.judul + '" (' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear() + ').');
        return '<article class="kartu ac muncul" style="animation-delay:' + (i * 70) + 'ms"><div class="tgl"><small>' + BLN[d.getMonth()].slice(0, 3) + '</small><b>' + d.getDate() + '</b><small>' + d.getFullYear() + '</small></div>' +
          '<div class="ad"><span class="kat">' + esc(k.kategori || 'Agenda') + '</span><h3>' + t(k.judul) + '</h3>' + (k.keterangan ? '<p>' + t(k.keterangan) + '</p>' : '') +
          '<div class="meta"><span>' + svg('agenda') + lengkap(d) + '</span>' + (k.jam ? '<span>' + svg('jam') + t(k.jam) + '</span>' : '') + (k.tempat ? '<span>' + svg('pin') + t(k.tempat) + '</span>' : '') + (k.penceramah && !k.foto ? '<span>' + svg('profil') + 'Penceramah: ' + t(k.penceramah) + '</span>' : '') + '</div>' +
          (k.foto ? '<div class="pcr"><img src="' + esc(gambar(k.foto, 200)) + '" alt="" loading="lazy"><span><small>Penceramah</small><b>' + t(k.penceramah || '') + '</b></span></div>' : '') +
          '<div class="aksi-ac"><button type="button" class="btn btn-1 kecil" data-bagi="' + i + '">' + svg('bagi') + 'Bagikan Agenda</button>' +
          (wa ? '<a class="btn btn-2 kecil" href="' + wa + '" target="_blank" rel="noopener">' + svg('wa') + 'Daftar / Tanya</a>' : '') + '</div></div></article>';
      }).join('') + '</div>';
      isi.addEventListener('click', function (e) {
        var b = e.target.closest('[data-bagi]'); if (b) bagikanAgenda(K[+b.getAttribute('data-bagi')], lengkap);
      });
    },
    artikel: function () {
      var A = (D.artikel || []).slice().sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
      var tg = function (s) { var d = new Date(s + 'T00:00:00'); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); };
      var par = function (x) { return Array.isArray(x.isi) ? x.isi : String(x.isi || '').split(/\n\s*\n|\r\n\s*\r\n/).map(function (p) { return p.trim(); }).filter(Boolean); };
      var ringkas = function (x) { if (x.ringkas) return x.ringkas; var s = par(x).join(' '); return s.length > 150 ? s.slice(0, 150).replace(/\s+\S*$/, '') + '…' : s; };
      var id = new URLSearchParams(location.search).get('baca');
      var a = id && A.filter(function (x) { return x.id === id; })[0];
      if (a) {
        document.title = polos(a.judul) + ' — ' + D.nama;
        $('.judul .kicker').textContent = (a.kategori || 'Artikel') + ' · ' + tg(a.tanggal);
        $('.judul h1').innerHTML = t(a.judul);
        $('.judul p').innerHTML = a.penulis ? 'Oleh ' + t(a.penulis) : '';
        var yt = ytId(a.youtube);
        isi.innerHTML = '<article class="kartu baca muncul">' + (a.contoh ? '<div class="ar-contoh"><b>Contoh artikel.</b>&nbsp;Artikel ini hanya contoh untuk menampilkan tata letak halaman.</div>' : '') +
          (a.sampul ? '<img class="cover" src="' + esc(gambar(a.sampul, 1400)) + '" alt="">' : '') +
          par(a).map(function (p) { return '<p>' + t(p).replace(/\n/g, '<br>') + '</p>'; }).join('') +
          (yt ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '" title="Video YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' : '') +
          '<a class="btn btn-2" href="./">← Semua Artikel</a></article>';
        return;
      }
      if (id && !a) { isi.innerHTML = '<div class="kosong">' + svg('artikel') + '<h2>Artikel tidak ditemukan</h2><p><a href="./">Kembali ke daftar artikel</a></p></div>'; return; }
      if (!A.length) { isi.innerHTML = '<div class="kosong muncul">' + svg('artikel') + '<h2>Belum Ada Artikel</h2><p>Artikel dan renungan Dhamma akan segera hadir.</p></div>'; return; }
      isi.innerHTML = '<div class="artikel">' + A.map(function (x, i) {
        var yt = ytId(x.youtube), sampul = x.sampul ? gambar(x.sampul, 800) : (yt ? 'https://i.ytimg.com/vi/' + yt + '/hqdefault.jpg' : '');
        return '<a class="kartu ar muncul" style="animation-delay:' + (i * 70) + 'ms" href="?baca=' + encodeURIComponent(x.id) + '">' + (sampul ? '<span class="cv-wrap"><img class="cover" src="' + esc(sampul) + '" alt="" loading="lazy">' + (yt ? '<span class="play">▶</span>' : '') + '</span>' : '<div class="cover kosongan">' + svg('artikel') + '</div>') +
          '<span class="kat">' + esc(x.kategori || 'Artikel') + ' · ' + tg(x.tanggal) + (x.contoh ? '<span class="contoh-tag">Contoh</span>' : '') + '</span><h3>' + t(x.judul) + '</h3><p>' + t(ringkas(x)) + '</p><span class="lanjut">Baca selengkapnya →</span></a>';
      }).join('') + '</div>';
    },
    paritta: function () {
      var P = window.PARITTA;
      if (!P) { isi.innerHTML = '<div class="kosong">' + svg('paritta') + '<h2>Data paritta belum dimuat</h2></div>'; return; }
      var LBL = { pali: '', tr: '', ins: '' };
      function blok(b) {
        var tipe = b[0], L = b[1], c = b[2] ? ' tengah' : '';
        if (tipe === 'lbl') return '<div class="pr-lbl">' + esc(L[0]) + '</div>';
        if (tipe === 'sub') return '<h4 class="pr-sub">' + esc(L.join(' ')) + '</h4>';
        if (tipe === 'li') return '<li>' + L.map(function (x, i) { return i ? '<span class="br">' + esc(x) + '</span>' : esc(x); }).join('') + '</li>';
        var dlmNo = false;
        return '<div class="pr-' + tipe + c + '">' + L.map(function (x) {
          var m = x.match(/^(\d+\)|[a-z]\)|\*\))\s+(.*)$/);
          if (m) { dlmNo = true; return '<p class="no"><b>' + esc(m[1]) + '</b><span>' + esc(m[2]) + '</span></p>'; }
          return '<p' + (dlmNo && !c ? ' class="ik"' : '') + '>' + esc(x) + '</p>';
        }).join('') + '</div>';
      }
      function badan(it, gi, ii, n) {
        var h = '', ul = false;
        it.b.forEach(function (b) {
          if (b[0] === 'li') { if (!ul) { h += '<ul class="pr-li">'; ul = true; } }
          else if (ul) { h += '</ul>'; ul = false; }
          h += blok(b);
        });
        if (ul) h += '</ul>';
        var nx = P.kelompok[gi].item[ii + 1];
        if (nx) h += '<button type="button" class="pr-next" data-g="' + gi + '" data-i="' + (ii + 1) + '">Selanjutnya: <b>' + esc(nx.j) + '</b>' + (nx.s ? ' <small>' + esc(nx.s) + '</small>' : '') + ' →</button>';
        return h;
      }
      isi.innerHTML = '<p class="pr-intro muncul">Pilih kegiatan puja untuk membuka paritta. Teks Pāli dicetak tegak, terjemahan dicetak miring, dan petunjuk dicetak kecil.</p>' +
        '<div class="pr muncul">' + P.kelompok.map(function (g, gi) {
          return '<section class="pr-g" id="g' + gi + '"><button type="button" class="pr-gh" data-g="' + gi + '" aria-expanded="false"><span class="pr-no">' + (gi + 1) + '</span><span class="pr-gt"><b>' + esc(g.judul) + '</b><small>' + esc(g.ket) + ' · ' + g.item.length + ' bacaan</small></span><span class="pr-ch" aria-hidden="true"></span></button>' +
            '<div class="pr-gb">' + g.item.map(function (it, ii) {
              return '<article class="pr-i" id="g' + gi + 'i' + ii + '"><button type="button" class="pr-ih" data-g="' + gi + '" data-i="' + ii + '" aria-expanded="false"><span class="pr-in">' + (ii + 1) + '</span><span class="pr-it"><b>' + esc(it.j) + '</b>' + (it.s ? '<small>' + esc(it.s) + '</small>' : '') + '</span><span class="pr-ch" aria-hidden="true"></span></button><div class="pr-ib"></div></article>';
            }).join('') + '</div></section>';
        }).join('') + '</div>' +
        '<aside class="pr-src"><b>Sumber</b><p><i>' + esc(P.sumber.judul) + '</i>. ' + esc(P.sumber.susun) + '. ' + esc(P.sumber.terbit) + '. ' + esc(P.sumber.hak) + '.</p><p>Teks paritta ditampilkan untuk keperluan puja bakti dan pembelajaran Dhamma, tidak untuk diperjualbelikan. Hak cipta terjemahan dan susunan tetap milik penerbit.</p></aside>';
      function tutupSemua(sel, kecuali) { isi.querySelectorAll(sel).forEach(function (el) { if (el !== kecuali) { el.classList.remove('buka'); var b = el.querySelector(':scope > button'); if (b) b.setAttribute('aria-expanded', 'false'); } }); }
      function bukaItem(gi, ii, gulir) {
        var el = $('#g' + gi + 'i' + ii); if (!el) return;
        var bd = el.querySelector('.pr-ib');
        if (!bd.innerHTML) bd.innerHTML = badan(P.kelompok[gi].item[ii], gi, ii);
        tutupSemua('.pr-i', el);
        el.classList.add('buka'); el.querySelector('.pr-ih').setAttribute('aria-expanded', 'true');
        if (gulir) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      }
      function bukaGrup(gi) {
        var g = $('#g' + gi);
        tutupSemua('.pr-g', g); tutupSemua('.pr-i');
        g.classList.add('buka'); g.querySelector('.pr-gh').setAttribute('aria-expanded', 'true');
        bukaItem(gi, 0, false);
        setTimeout(function () { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
      }
      isi.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var gi = +b.getAttribute('data-g');
        if (b.classList.contains('pr-gh')) {
          var g = $('#g' + gi);
          if (g.classList.contains('buka')) { g.classList.remove('buka'); b.setAttribute('aria-expanded', 'false'); } else bukaGrup(gi);
        } else if (b.classList.contains('pr-ih')) {
          var el = b.parentNode;
          if (el.classList.contains('buka')) { el.classList.remove('buka'); b.setAttribute('aria-expanded', 'false'); } else bukaItem(gi, +b.getAttribute('data-i'), true);
        } else if (b.classList.contains('pr-next')) bukaItem(gi, +b.getAttribute('data-i'), true);
      });
    },
  };
  muat(function () { (R[HAL] || function () {})(); });
})();
