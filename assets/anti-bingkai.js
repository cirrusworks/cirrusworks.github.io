/* Menolak halaman ditampilkan di dalam bingkai (iframe) situs lain, supaya klik pengunjung tidak bisa dibajak. */
(function () {
  'use strict';
  if (window.top === window.self) return;
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) { /* diblokir peramban: halaman tetap tersembunyi */ }
})();
