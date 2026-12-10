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
    ['kegiatan', 'Kegiatan', 'kegiatan/'],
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
    kegiatan: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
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
  function t(s) { return esc(s).replace(/\[([^\]]*)\]/g, '$1'); }
  function rp(n) { return 'Rp ' + Math.round(Math.abs(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function $(s) { return document.querySelector(s); }
  var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  function bulan(s) { var p = String(s).split('-'); return BLN[+p[1] - 1] + ' ' + p[0]; }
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

  var sos = [];
  if (D.whatsapp) sos.push('<a href="' + waLink('Namo Buddhaya, saya ingin bertanya tentang ' + D.nama + '.') + '" target="_blank" rel="noopener">WhatsApp</a>');
  if (D.instagram) sos.push('<a href="https://instagram.com/' + esc(D.instagram) + '" target="_blank" rel="noopener">Instagram</a>');
  if (D.email) sos.push('<a href="mailto:' + esc(D.email) + '">Email</a>');
  var foot = document.createElement('footer'); foot.className = 'kaki';
  foot.innerHTML = '<div class="wrap"><span>© ' + new Date().getFullYear() + ' ' + esc(D.nama) + ' · Sabbe sattā bhavantu sukhitattā</span><span class="sos">' + sos.join('') + '<a href="https://cirrusworks.my.id/" target="_blank" rel="noopener">Dibuat oleh Cirrus Works</a></span></div>';
  document.body.appendChild(foot);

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

  /* ---------- isi tiap halaman ---------- */
  var isi = $('#isi'); if (!isi) return;
  var R = {
    beranda: function () {
      $('#sambut').innerHTML = t(D.sambutan);
      var ket = { profil: 'Sejarah, kegiatan, dan jadwal', 'visi-misi': 'Arah dan tujuan kami', struktur: 'Pengurus periode ini', kegiatan: 'Acara yang akan datang', artikel: 'Bacaan dan renungan Dhamma', paritta: 'Kumpulan paritta', 'laporan-dana': 'Transparansi keuangan', donasi: 'Dukung kegiatan Dhamma' };
      var warna = { profil: ['#FFF3D6', '#8E3200'], 'visi-misi': ['#EEF6E4', '#4F7F17'], struktur: ['#FFE9E2', '#C2410C'], kegiatan: ['#F3E8FF', '#7A3DB8'], artikel: ['#E6F6F4', '#0F7A6C'], paritta: ['#FFF0E0', '#B4541A'], 'laporan-dana': ['#E8F1FF', '#2B5BB5'], donasi: ['#FFE5E5', '#D93A3A'] };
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
          return '<div class="org"><div class="av">' + (s.foto ? '<img src="' + B + esc(s.foto) + '" alt="">' : ini(s.nama)) + '</div><small>' + esc(s.jabatan) + '</small><b>' + t(s.nama) + '</b></div>';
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
      var L = (D.laporan || []).slice().sort(function (a, b) { return a.bulan < b.bulan ? -1 : 1; });
      var saldo = +D.saldoAwal || 0, maks = 1, tin = 0, tout = 0;
      L.forEach(function (r) { r.awal = saldo; saldo += (+r.masuk || 0) - (+r.keluar || 0); r.akhir = saldo; tin += +r.masuk || 0; tout += +r.keluar || 0; maks = Math.max(maks, r.masuk || 0, r.keluar || 0); });
      var per = L.length ? (L.length > 1 ? bulan(L[0].bulan) + ' – ' + bulan(L[L.length - 1].bulan) : bulan(L[0].bulan)) : '';
      $('#periode').textContent = per ? 'Periode ' + per + '. Saldo awal ' + rp(+D.saldoAwal || 0) + '.' : 'Laporan akan ditampilkan di sini.';
      isi.innerHTML = (D.CONTOH ? '<div class="contoh"><b>Contoh tampilan.</b> Angka di bawah belum data asli.</div>' : '') +
        '<div class="ring muncul"><div class="in"><small>Total Pemasukan</small><b>' + rp(tin) + '</b></div><div class="out"><small>Total Pengeluaran</small><b>' + rp(tout) + '</b></div><div class="sal"><small>Saldo Saat Ini</small><b>' + (saldo < 0 ? '−' : '') + rp(saldo) + '</b></div></div>' +
        '<div class="kartu muncul" style="animation-delay:80ms;padding:10px 14px"><div class="tbl-wrap"><table class="tabel"><thead><tr><th>Bulan</th><th class="n">Pemasukan</th><th class="n">Pengeluaran</th><th class="n">Saldo Akhir</th></tr></thead><tbody>' +
        (L.length ? L.slice().reverse().map(function (r) {
          return '<tr><td><b>' + bulan(r.bulan) + '</b>' + (r.catatan ? '<div class="ket">' + esc(r.catatan) + '</div>' : '') +
            '<div class="bar"><i style="width:' + (r.masuk / maks * 100).toFixed(1) + '%;background:#5E9420"></i><i style="width:' + (r.keluar / maks * 100).toFixed(1) + '%;background:#FF5F5F"></i></div></td>' +
            '<td class="n" style="color:#4F7F17">' + rp(r.masuk || 0) + '</td><td class="n" style="color:#D93A3A">' + rp(r.keluar || 0) + '</td><td class="n"><b>' + (r.akhir < 0 ? '−' : '') + rp(r.akhir) + '</b></td></tr>';
        }).join('') : '<tr><td colspan="4" class="ket" style="text-align:center;padding:30px">Belum ada laporan.</td></tr>') +
        '</tbody></table></div></div>';
    },
    kegiatan: function () {
      var hari = new Date(); hari.setHours(0, 0, 0, 0);
      var HR = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      var K = (D.kegiatan || []).filter(function (k) { return new Date(k.tanggal + 'T00:00:00') >= hari; })
        .sort(function (a, b) { return a.tanggal < b.tanggal ? -1 : 1; });
      if (!K.length) { isi.innerHTML = '<div class="kosong muncul">' + svg('kegiatan') + '<h2>Belum Ada Kegiatan Terjadwal</h2><p>Jadwal kegiatan berikutnya akan diumumkan di halaman ini.</p></div>'; return; }
      isi.innerHTML = '<div class="acara">' + K.map(function (k, i) {
        var d = new Date(k.tanggal + 'T00:00:00');
        var wa = waLink('Namo Buddhaya, saya ingin mendaftar/bertanya tentang kegiatan "' + k.judul + '" (' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear() + ').');
        return '<article class="kartu ac muncul" style="animation-delay:' + (i * 70) + 'ms"><div class="tgl"><small>' + BLN[d.getMonth()].slice(0, 3) + '</small><b>' + d.getDate() + '</b><small>' + d.getFullYear() + '</small></div>' +
          '<div class="ad"><span class="kat">' + esc(k.kategori || 'Kegiatan') + '</span><h3>' + t(k.judul) + '</h3><p>' + t(k.keterangan || '') + '</p>' +
          '<div class="meta"><span>' + svg('kegiatan') + HR[d.getDay()] + ', ' + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear() + '</span>' + (k.jam ? '<span>' + svg('jam') + t(k.jam) + '</span>' : '') + (k.tempat ? '<span>' + svg('pin') + t(k.tempat) + '</span>' : '') + '</div>' +
          (wa ? '<a class="btn btn-2 kecil" href="' + wa + '" target="_blank" rel="noopener">' + svg('wa') + 'Daftar / Tanya</a>' : '') + '</div></article>';
      }).join('') + '</div>';
    },
    artikel: function () {
      var A = (D.artikel || []).slice().sort(function (a, b) { return a.tanggal < b.tanggal ? 1 : -1; });
      var tg = function (s) { var d = new Date(s + 'T00:00:00'); return d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear(); };
      var id = new URLSearchParams(location.search).get('baca');
      var a = id && A.filter(function (x) { return x.id === id; })[0];
      if (a) {
        document.title = t(a.judul).replace(/<[^>]+>/g, '') + ' — ' + D.nama;
        $('.judul .kicker').textContent = (a.kategori || 'Artikel') + ' · ' + tg(a.tanggal);
        $('.judul h1').innerHTML = t(a.judul);
        $('.judul p').innerHTML = a.penulis ? 'Oleh ' + t(a.penulis) : '';
        isi.innerHTML = '<article class="kartu baca muncul">' + (a.contoh ? '<div class="ar-contoh"><b>Contoh artikel.</b>&nbsp;Artikel ini hanya contoh untuk menampilkan tata letak halaman.</div>' : '') + (a.gambar ? '<img class="cover" src="' + B + esc(a.gambar) + '" alt="">' : '') + (a.isi || []).map(function (p) { return '<p>' + t(p) + '</p>'; }).join('') +
          '<a class="btn btn-2" href="./">← Semua Artikel</a></article>';
        return;
      }
      if (!A.length) { isi.innerHTML = '<div class="kosong muncul">' + svg('artikel') + '<h2>Belum Ada Artikel</h2><p>Artikel dan renungan Dhamma akan segera hadir.</p></div>'; return; }
      isi.innerHTML = '<div class="artikel">' + A.map(function (x, i) {
        return '<a class="kartu ar muncul" style="animation-delay:' + (i * 70) + 'ms" href="?baca=' + encodeURIComponent(x.id) + '">' + (x.gambar ? '<img class="cover" src="' + B + esc(x.gambar) + '" alt="">' : '<div class="cover kosongan">' + svg('artikel') + '</div>') +
          '<span class="kat">' + esc(x.kategori || 'Artikel') + ' · ' + tg(x.tanggal) + (x.contoh ? '<span class="contoh-tag">Contoh</span>' : '') + '</span><h3>' + t(x.judul) + '</h3><p>' + t(x.ringkas || '') + '</p><span class="lanjut">Baca selengkapnya →</span></a>';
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
  (R[HAL] || function () {})();
})();
