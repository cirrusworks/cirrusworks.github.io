/* =========================================================
   LINK DOWNLOAD APK
   Isi dengan link file STNK-Alert.apk, contoh:
   'https://cirrusprinting.store/STNK-Alert/STNK-Alert.apk'
   atau link Google Drive / GitHub Releases.
   Kalau dikosongkan, tombol tampil "Segera Tersedia".
   ========================================================= */
var LINK_DOWNLOAD = 'https://github.com/cirrusprinting/cirrusprinting.github.io/releases/latest/download/STNK-Alert.apk';

/* KUNCI DOWNLOAD
   true  = tombol Download memunculkan popup "Hubungi WhatsApp" (APK tidak langsung terunduh)
   false = tombol Download langsung mengunduh APK dari LINK_DOWNLOAD */
var KUNCI_DOWNLOAD = true;
var NOMOR_WA = '62881080007701';
var PESAN_WA = 'Halo saya mau download STNK Alert..';

/* TEKS JUMLAH DOWNLOAD
   Isi teks di bawah agar yang tampil teks tetap (tidak mengambil angka dari GitHub).
   Kosongkan ('') untuk menampilkan angka asli dari GitHub Releases. */
var TEKS_DOWNLOAD_MANUAL = 'Lebih dari 100x Didownload';

var HAL = [
  ['beranda', 'Beranda'],
  ['fitur', 'Fitur'],
  ['cara-kerja', 'Cara Kerja & Privasi'],
  ['download', 'Download & Instal'],
  ['pengaturan', 'Agar Alarm Berbunyi'],
  ['faq', 'FAQ']
];
var mainEl = document.querySelector('main');

function buka() {
  var h = (location.hash || '#beranda').slice(1), scrollKe = null;
  if (h === 'unduh') { h = 'download'; scrollKe = 'unduh'; }
  var idx = HAL.findIndex(function (x) { return x[0] === h; });
  if (idx < 0) { h = 'beranda'; idx = 0; }
  document.querySelectorAll('.page').forEach(function (p) { p.classList.toggle('on', p.id === 'p-' + h); });
  document.querySelectorAll('#tabs a').forEach(function (a) {
    var on = a.dataset.p === h; a.classList.toggle('on', on);
    if (on && a.scrollIntoView) a.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
  // beranda punya hero sendiri di luar <main>, main tetap tampil untuk navigasi bawah
  mainEl.style.paddingTop = h === 'beranda' ? '0' : '';
  var nav = '', s = HAL[idx - 1], n = HAL[idx + 1];
  if (s) nav += '<a href="#' + s[0] + '"><span class="k">Sebelumnya</span><span class="n">&larr; ' + s[1] + '</span></a>';
  if (n) nav += '<a class="nx" href="#' + n[0] + '"><span class="k">Selanjutnya</span><span class="n">' + n[1] + ' &rarr;</span></a>';
  document.getElementById('lanjut').innerHTML = nav;
  var t = scrollKe && document.getElementById(scrollKe);
  if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
  else window.scrollTo(0, 0);
  document.title = (h === 'beranda' ? '' : HAL[idx][1] + ' · ') + 'STNK Alert: Aplikasi Pengingat Bayar Pajak Kendaraan';
}

var IKON_KUNCI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
function pasangDownload() {
  var pop = document.getElementById('popWa');
  document.getElementById('popWaBtn').href = 'https://wa.me/' + NOMOR_WA + '?text=' + encodeURIComponent(PESAN_WA);
  function tutup() { pop.classList.add('hide'); document.body.classList.remove('kunci'); }
  document.getElementById('popWaX').onclick = tutup;
  document.getElementById('popWaBtn').addEventListener('click', function () { setTimeout(tutup, 300); });
  pop.addEventListener('click', function (e) { if (e.target === pop) tutup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.classList.contains('hide')) tutup(); });
  document.querySelectorAll('.dl').forEach(function (a) {
    if (KUNCI_DOWNLOAD) {
      var ik = a.querySelector('svg'); if (ik) ik.outerHTML = IKON_KUNCI;
      a.addEventListener('click', function (e) { e.preventDefault(); pop.classList.remove('hide'); document.body.classList.add('kunci'); });
      return;
    }
    var dalamHalDownload = a.closest('#p-download') || a.closest('#p-faq');
    if (LINK_DOWNLOAD) {
      if (dalamHalDownload) { a.href = LINK_DOWNLOAD; a.setAttribute('download', ''); a.setAttribute('rel', 'noopener'); }
    } else if (dalamHalDownload) {
      a.classList.add('off'); a.removeAttribute('href');
      a.querySelector('span').textContent = 'Segera Tersedia';
    }
  });
}

document.getElementById('thn').textContent = new Date().getFullYear();
pasangDownload();
/* ===== Preview UI =====
   Urutan: videoui.mp4 (tidak otomatis main), lalu fotoui1.png s/d fotoui5.png.
   Semua file ditaruh di folder STNK-Alert. Sampul video opsional: videoui-sampul.png */
var VIDEO_UI = 'videoui.mp4';
var SAMPUL_VIDEO = 'videoui-sampul.png';
var FOTO_UI = ['fotoui1.png', 'fotoui2.png', 'fotoui3.png', 'fotoui4.png', 'fotoui5.png'];
var JEDA = 4000;
(function () {
  var DIR = '/STNK-Alert/';
  var wadah = document.getElementById('slides'), dots = document.getElementById('dots');
  var lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), lbVid = document.getElementById('lbVid'), lbK = document.getElementById('lbK');
  var el = [], ke = 0, timer = null, lbBuka = false, habisGeser = false, videoMain = false, vid = null;

  function titik(i) {
    var b = document.createElement('button'); b.setAttribute('aria-label', 'Slide ' + (i + 1));
    b.onclick = function () { ke = i; tampil(); mulai(); }; dots.appendChild(b);
  }

  /* slide video */
  if (VIDEO_UI) {
    var box = document.createElement('div'); box.className = 'vslide'; box.dataset.video = '1';
    vid = document.createElement('video');
    vid.src = DIR + VIDEO_UI + '#t=0.1'; vid.preload = 'metadata'; vid.playsInline = true; vid.setAttribute('playsinline', '');
    var sampul = new Image(); sampul.onload = function () { vid.poster = sampul.src; }; sampul.src = DIR + SAMPUL_VIDEO;
    var tbl = document.createElement('button'); tbl.className = 'putar'; tbl.type = 'button';
    tbl.innerHTML = '<span class="pic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></span><span>Putar Video</span>';
    tbl.onclick = function (e) { e.stopPropagation(); putar(); };
    vid.onerror = function () { box.classList.add('gagal'); tbl.querySelector('span:last-child').textContent = 'Video Belum Tersedia'; tbl.disabled = true; };
    vid.onended = function () { berhenti(); geser(1); mulai(); };
    vid.onpause = function () { if (videoMain && !vid.ended) { videoMain = false; box.classList.remove('main'); mulai(); } };
    box.appendChild(vid); box.appendChild(tbl);
    wadah.appendChild(box); el.push(box); titik(0);
  }
  function putar() {
    videoMain = true; clearInterval(timer);
    vid.controls = true; box.classList.add('main');
    var p = vid.play(); if (p && p.catch) p.catch(function () {});
  }
  function berhenti() {
    if (!vid) return;
    videoMain = false; if (!vid.paused) vid.pause();
    vid.controls = false; box.classList.remove('main');
  }

  /* slide foto */
  FOTO_UI.forEach(function (f) {
    var i = el.length, img = new Image(); img.src = DIR + f; img.alt = 'Preview Tampilan STNK Alert ' + (i + 1);
    img.onerror = function () { var d = document.createElement('div'); d.className = 'kosong' + (img.classList.contains('on') ? ' on' : ''); d.textContent = 'Preview Tampilan ' + f.replace(/\D/g, ''); d.dataset.kosong = '1'; wadah.replaceChild(d, img); el[i] = d; };
    wadah.appendChild(img); el.push(img); titik(i);
  });

  function tampil() {
    if (vid && !el[ke].dataset.video) berhenti();
    el.forEach(function (x, i) { x.classList.toggle('on', i === ke); });
    [].forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === ke); });
    if (lbBuka) isiLb();
  }
  function geser(n) { ke = (ke + n + el.length) % el.length; tampil(); }
  function mulai() { clearInterval(timer); if (!lbBuka && !videoMain) timer = setInterval(function () { geser(1); }, JEDA); }

  function isiLb() {
    var s = el[ke];
    lbVid.pause();
    if (s.dataset.video) {
      lbImg.classList.add('hide'); lbVid.classList.remove('hide');
      if (lbVid.dataset.src !== vid.src) { lbVid.src = vid.src; lbVid.dataset.src = vid.src; }
      if (vid.poster) lbVid.poster = vid.poster;
    } else {
      lbVid.classList.add('hide'); lbImg.classList.remove('hide');
      if (s.dataset.kosong) { lbImg.removeAttribute('src'); lbImg.alt = 'Foto belum diunggah'; } else lbImg.src = s.src;
    }
    lbK.textContent = (ke + 1) + ' / ' + el.length;
  }
  function bukaLb() {
    if (el[ke].dataset.video) return;               // slide video: pakai tombol Putar Video
    lbBuka = true; clearInterval(timer); isiLb();
    lb.classList.remove('hide'); document.body.classList.add('kunci');
    history.pushState({ lb: 1 }, '', location.href); // tombol Back HP menutup foto
  }
  function tutupLb(dariBack) {
    if (!lbBuka) return;
    lbBuka = false; lbVid.pause(); lb.classList.add('hide'); document.body.classList.remove('kunci');
    if (!dariBack && history.state && history.state.lb) history.back();
    mulai();
  }
  wadah.addEventListener('click', function () { if (habisGeser) { habisGeser = false; return; } bukaLb(); });
  document.getElementById('sPrev').onclick = function () { geser(-1); mulai(); };
  document.getElementById('sNext').onclick = function () { geser(1); mulai(); };
  document.getElementById('lbX').onclick = function () { tutupLb(false); };
  document.getElementById('lbP').onclick = function (e) { e.stopPropagation(); geser(-1); };
  document.getElementById('lbN').onclick = function (e) { e.stopPropagation(); geser(1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) tutupLb(false); });
  window.addEventListener('popstate', function () { if (lbBuka) tutupLb(true); });
  document.addEventListener('keydown', function (e) {
    if (!lbBuka) return;
    if (e.key === 'Escape') tutupLb(false);
    else if (e.key === 'ArrowLeft') geser(-1);
    else if (e.key === 'ArrowRight') geser(1);
  });
  // geser dengan jari di HP (tidak aktif saat video sedang diputar)
  var x0 = null;
  [wadah, lb].forEach(function (t) {
    t.addEventListener('touchstart', function (e) { x0 = (videoMain && t === wadah) ? null : e.touches[0].clientX; }, { passive: true });
    t.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { habisGeser = t === wadah; setTimeout(function () { habisGeser = false; }, 400); geser(dx < 0 ? 1 : -1); if (!lbBuka) mulai(); }
    });
  });
  tampil(); mulai();
})();
/* ===== Jumlah download dari GitHub Releases (disimpan 15 menit di browser) ===== */
(function () {
  var API = 'https://api.github.com/repos/cirrusprinting/cirrusprinting.github.io/releases?per_page=100';
  var KUNCI = 'stnk_jml_dl', SIMPAN = 15 * 60 * 1000;
  function tampilkan(n) {
    if (!n || n < 1) return;
    var teks = n.toLocaleString('id-ID');
    document.querySelectorAll('.jml-dl').forEach(function (d) { d.querySelector('.jml-n').textContent = teks; d.classList.remove('hide'); });
  }
  if (TEKS_DOWNLOAD_MANUAL) {
    document.querySelectorAll('.jml-dl').forEach(function (d) { d.querySelector('span').textContent = TEKS_DOWNLOAD_MANUAL; d.classList.remove('hide'); });
    return;
  }
  try { var c = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (c) { tampilkan(c.n); if (Date.now() - c.t < SIMPAN) return; } } catch (e) {}
  fetch(API, { headers: { 'Accept': 'application/vnd.github+json' } }).then(function (r) {
    if (!r.ok) throw new Error(r.status); return r.json();
  }).then(function (rilis) {
    var n = 0;
    rilis.forEach(function (r) { (r.assets || []).forEach(function (a) { if (/stnk.*\.apk$/i.test(a.name)) n += a.download_count || 0; }); });
    try { localStorage.setItem(KUNCI, JSON.stringify({ n: n, t: Date.now() })); } catch (e) {}
    tampilkan(n);
  }).catch(function () {});
})();
window.addEventListener('hashchange', buka);
buka();
