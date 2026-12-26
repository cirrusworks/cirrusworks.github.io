/* =================================================================
   ✏️ DAFTAR MENU ADMIN
   url: alamat halaman. Kosongkan ('') → muncul notif "Akan Segera Hadir".
   ================================================================= */
var MENU = [
  { judul: 'Saving Management', ket: 'Kelola dan atur tabungan disini', url: 'tabungan/', warna: '#04d2e6', ikon: 'tabungan' },
  { judul: 'Hitung Kathina', ket: 'Super admin Kathina: perhitungan & pembagian dana Kathina.', url: 'kathina/', warna: '#ff0e82', ikon: 'hitung' },
  { judul: 'Coming Soon', ket: 'Fitur baru sedang disiapkan.', url: '', warna: '#8b7bff', ikon: 'soon' }
];
/* ================================================================= */

var IKON = {
  uang: '<svg viewBox="0 0 24 24" fill="none" stroke="#151827" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/><path d="M7 15h3"/><circle cx="17" cy="15" r="1.4" fill="#151827"/></svg>',
  tabungan: '<svg viewBox="0 0 24 24" fill="none" stroke="#151827" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 10c0-3.3-3.1-6-7-6S5 6.7 5 10c0 1.7.8 3.2 2 4.3V18h3v-2h4v2h3v-3.7c1.2-1.1 2-2.6 2-4.3z"/><path d="M15 9h.01"/><path d="M10 4.3C10.5 3 11.6 2 13 2"/></svg>',
  hitung: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2.5" width="16" height="19" rx="2.5"/><rect x="7.5" y="5.5" width="9" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg>',
  soon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>'
};
var PANAH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

document.getElementById('menu').innerHTML = MENU.map(function (m, i) {
  var buka = !!m.url;
  return '<a class="bub' + (buka ? ' utama' : ' soon') + '" style="--a:' + m.warna + '" href="' + (buka ? esc(m.url) : '#') + '" data-i="' + i + '">' +
    (m.tag ? '<span class="tag demo">' + esc(m.tag) + '</span>' : !buka ? '<span class="tag">SEGERA</span>' : '<span class="no">0' + (i + 1) + '</span>') +
    '<span class="ic">' + (IKON[m.ikon] || IKON.soon) + '</span>' +
    '<h2>' + esc(m.judul) + (m.tag ? ' <small style="font-size:13px;color:#b9bdcc">(' + esc(m.tag.charAt(0) + m.tag.slice(1).toLowerCase()) + ')</small>' : '') + '</h2>' +
    '<p>' + esc(m.ket) + '</p>' +
    '<span class="go">' + (buka ? 'Buka halaman' : 'Lihat info') + PANAH + '</span></a>';
}).join('');

document.getElementById('menu').addEventListener('click', function (e) {
  var a = e.target.closest('.bub'); if (!a) return;
  var m = MENU[+a.dataset.i];
  if (m.url) return;
  e.preventDefault();
  segeraHadir(m.judul);
});

function segeraHadir(judul) {
  var d = document.createElement('div');
  d.className = 'ov';
  d.innerHTML = '<div class="pop" role="dialog" aria-modal="true"><div class="big"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg></div>' +
    '<h3>Akan Segera Hadir</h3><p><b>' + esc(judul) + '</b> sedang kami siapkan. Nantikan ya!</p><button type="button">Oke, mengerti</button></div>';
  function tutup() { d.remove(); document.removeEventListener('keydown', esc1); }
  function esc1(e) { if (e.key === 'Escape') tutup(); }
  d.addEventListener('click', function (e) { if (e.target === d || e.target.tagName === 'BUTTON') tutup(); });
  document.addEventListener('keydown', esc1);
  document.body.appendChild(d);
  d.querySelector('button').focus();
}

// sapaan & jam
(function () {
  var h = new Date().getHours();
  document.getElementById('sapa').textContent = (h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam');
  document.getElementById('th').textContent = new Date().getFullYear();
  function jam() {
    var d = new Date();
    document.getElementById('jam').textContent = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + ' · ' +
      d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  }
  jam(); setInterval(jam, 30000);
})();


/* ---------- login: sesi dipakai bersama dengan Saving Management ---------- */
var API_TB = 'https://script.google.com/macros/s/AKfycbxIUSkhk94XdHD6KAnf54tD3bwDXRAE0T9etsKhzM1n0Sys4FLffxp-ghQraQfzRfuY/exec';
var API_KT = 'https://script.google.com/macros/s/AKfycbyfG3e_qNfHMODoI8hS1AneIXF73llJB38dWCmJcFbhUh-ljKyc-ZChWeQUWzh2XnKW/exec';
var TOKEN_KEY = 'cirrus_tabungan_token', TOKEN_KT = 'cirrus_kathina_admin_token';
function apiTB(name, args) { return panggil(API_TB, name, args); }
function panggil(url, name, args) {
  return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: name, args: args || {} }) })
    .then(function (r) { return r.json(); }, function () { throw new Error('Tidak bisa terhubung ke server. Cek internet.'); })
    .then(function (r) { if (!r.ok) throw new Error(r.error || 'Gagal'); return JSON.parse(r.data); });
}
function ambilToken() { return Sesi.ambil(TOKEN_KEY); }
function tampilMenu(on) {
  document.getElementById('cek').classList.add('hide');
  document.getElementById('fLogin').classList.toggle('hide', on);
  document.getElementById('menu').classList.toggle('hide', !on);
  document.getElementById('keluarBox').classList.toggle('hide', !on);
  if (!on) setTimeout(function () { document.getElementById('lId').focus(); }, 50);
}
(function () {
  var t = ambilToken();
  if (!t) return tampilMenu(false);
  apiTB('data', { token: t }).then(function () { tampilMenu(true); })
    .catch(function () { Sesi.hapus(TOKEN_KEY); tampilMenu(false); });
})();
document.getElementById('fLogin').addEventListener('submit', function (e) {
  e.preventDefault();
  var b = document.getElementById('lBtn'), er = document.getElementById('lErr');
  b.disabled = true; b.textContent = 'Memeriksa…'; er.classList.add('hide');
  apiTB('login', { id: document.getElementById('lId').value.trim(), password: document.getElementById('lPw').value })
    .then(function (r) {
      Sesi.simpan(TOKEN_KEY, r.token);
      document.getElementById('lPw').value = ''; tampilMenu(true);
    })
    .catch(function (x) { er.textContent = x.message; er.classList.remove('hide'); })
    .then(function () { b.disabled = false; b.textContent = 'Masuk'; });
});
document.getElementById('btnKeluar').addEventListener('click', function () {
  // Keluar dari menu admin berarti keluar dari semua halaman di dalamnya
  var t = ambilToken(), k = Sesi.ambil(TOKEN_KT);
  Sesi.keluar([TOKEN_KEY, TOKEN_KT, 'cirrus_kathina_admin_nama'], Promise.all([t && panggil(API_TB, 'logout', { token: t }), k && panggil(API_KT, 'logout', { token: k })]));
  tampilMenu(false);
});
