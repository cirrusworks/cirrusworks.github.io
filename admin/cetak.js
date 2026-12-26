/* Dipakai jendela laporan (Tabungan & Kathina): membuka dialog cetak dan menghidupkan tombolnya. */
(function () {
  'use strict';
  // jendela laporan tidak memegang sesi, dan ikut tertutup saat pengelola keluar
  try { sessionStorage.clear(); } catch (e) {}
  try { new BroadcastChannel('sesi_cirrus').onmessage = function () { window.close(); }; } catch (e) {}
  var b = document.querySelector('.bar button');
  if (b) b.addEventListener('click', function () { window.print(); });
  setTimeout(function () { window.print(); }, 500);
})();
