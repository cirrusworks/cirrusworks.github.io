/* Cetiya Cagadhamma — menyusun menu, isi halaman, dan kaki halaman dari data.js */
(function () {
  'use strict';
  var D = window.CETIYA || {};
  var tag = document.currentScript, B = (tag && tag.getAttribute('data-base')) || './';
  var HAL = document.body.getAttribute('data-page') || 'beranda';

  var MENU = [
    ['beranda', 'Beranda', ''],
    ['profil', 'Profil', 'profil/'],
    ['visi-misi', 'Visi & Misi', 'visi-misi/'],
    ['struktur', 'Struktur', 'struktur/'],
    ['laporan-dana', 'Laporan Dana', 'laporan-dana/'],
    ['donasi', 'Donasi', 'donasi/'],
  ];
  var IK = {
    profil: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0"/>',
    'visi-misi': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    struktur: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    donasi: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    'laporan-dana': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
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
  var head = document.createElement('header'); head.className = 'top';
  head.innerHTML = '<div class="wrap"><a class="brand" href="' + B + '"><img src="' + B + 'logo-cetiya-icon.png" alt=""><span><b>' + esc(D.nama) + '</b><small>' + esc(D.slogan) + '</small></span></a>' +
    '<button class="burger" type="button" aria-label="Buka menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
    '<nav class="nav" aria-label="Menu utama">' + MENU.map(function (m) {
      return '<a href="' + B + m[2] + '" class="' + (m[0] === HAL ? 'on ' : '') + (m[0] === 'donasi' ? 'don' : '') + '"' + (m[0] === HAL ? ' aria-current="page"' : '') + '>' + m[1] + '</a>';
    }).join('') + '</nav></div>';
  document.body.insertBefore(head, document.body.firstChild);
  var nav = head.querySelector('.nav'), bg = head.querySelector('.burger');
  bg.addEventListener('click', function () { var b = nav.classList.toggle('buka'); bg.setAttribute('aria-expanded', String(b)); });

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
      var ket = { profil: 'Sejarah, kegiatan, dan jadwal', 'visi-misi': 'Arah dan tujuan kami', struktur: 'Pengurus periode ini', 'laporan-dana': 'Transparansi keuangan', donasi: 'Dukung kegiatan Dhamma' };
      var warna = { profil: ['#FFF3D6', '#8E3200'], 'visi-misi': ['#EEF6E4', '#4F7F17'], struktur: ['#FFE9E2', '#C2410C'], 'laporan-dana': ['#E8F1FF', '#2B5BB5'], donasi: ['#FFE5E5', '#D93A3A'] };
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
  };
  (R[HAL] || function () {})();
})();
