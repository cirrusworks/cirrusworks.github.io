/* Penyimpan sesi login untuk halaman admin dan pengelola.
   - Token disimpan per tab (sessionStorage) dan hilang saat tab ditutup, tidak tertinggal di perangkat.
   - Tanpa aktivitas selama batas waktu, sesi dihapus dan halaman kembali ke login.
   Batas menit diatur di tag <script ... data-menit="30">. */
window.Sesi = (function () {
  'use strict';
  var MENIT = Number(document.currentScript.getAttribute('data-menit')) || 30, AKTIF = 'sesi_aktif';
  var TOKEN = ['cirrus_tabungan_token', 'cirrus_kathina_admin_token', 'cirrus_kathina_admin_nama', 'cirrus_kathina_admin_lihat', 'cirrus_kathina_token', 'cirrus_kathina_nama', 'cetiya_admin_token'];

  function coba(fn) { try { return fn(); } catch (e) { return null; } }
  function ambil(k) { return coba(function () { return sessionStorage.getItem(k); }) || ''; }
  function simpan(k, v) { coba(function () { sessionStorage.setItem(k, v); }); catat(); }
  function hapus(k) { coba(function () { sessionStorage.removeItem(k); }); }
  function catat() { coba(function () { sessionStorage.setItem(AKTIF, String(Date.now())); }); }
  function adaToken() { return TOKEN.some(function (k) { return ambil(k); }); }
  function basi() { return adaToken() && Date.now() - (Number(ambil(AKTIF)) || 0) > MENIT * 60000; }
  function bersihkan() { TOKEN.forEach(hapus); }

  // token lama yang pernah disimpan permanen di perangkat ini dibuang
  TOKEN.forEach(function (k) { coba(function () { localStorage.removeItem(k); }); });
  if (basi()) bersihkan();

  var terakhir = 0;
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(function (n) {
    addEventListener(n, function () { var t = Date.now(); if (t - terakhir > 15000 && !basi()) { terakhir = t; catat(); } }, { passive: true, capture: true });
  });
  function periksa() { if (basi()) { bersihkan(); if (kanal) kanal.postMessage([]); location.reload(); } }
  setInterval(periksa, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) periksa(); });
  // tombol Kembali setelah keluar tidak boleh menampilkan data lama dari memori peramban
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });

  // Keluar di satu tab ikut menutup sesi yang sama di tab lain
  var kanal = coba(function () { return new BroadcastChannel('sesi_cirrus'); });
  if (kanal) kanal.onmessage = function (e) {
    var kena = (Array.isArray(e.data) ? e.data : []).filter(function (k) { return TOKEN.indexOf(k) > -1 && ambil(k); });
    if (kena.length) { kena.forEach(hapus); location.reload(); }
  };
  /** Hapus token, beri tahu tab lain, tunggu server membatalkan sesi (paling lama 2 detik), lalu muat ulang supaya data hilang dari layar. */
  function keluar(kunci, janji) {
    kunci.forEach(hapus);
    if (kanal) kanal.postMessage(kunci);
    function ulang() { location.reload(); }
    Promise.race([Promise.resolve(janji).catch(function () {}), new Promise(function (r) { setTimeout(r, 2000); })]).then(ulang, ulang);
  }

  return { ambil: ambil, simpan: simpan, hapus: hapus, keluar: keluar };
})();
