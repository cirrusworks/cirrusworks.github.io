/* =================================================================
   PENGATURAN — tempel link /exec dari Apps Script spreadsheet "Kathina"
   ================================================================= */
var API_URL = 'https://script.google.com/macros/s/AKfycbyfG3e_qNfHMODoI8hS1AneIXF73llJB38dWCmJcFbhUh-ljKyc-ZChWeQUWzh2XnKW/exec';   // contoh: 'https://script.google.com/macros/s/AKfy.../exec'
/* ================================================================= */

var TOKEN_KEY = 'cirrus_kathina_token', NAMA_KEY = 'cirrus_kathina_nama', OP_KEY = 'cirrus_kathina_operator';
var S = { token: Sesi.ambil(TOKEN_KEY) || '', data: null, konf: null };
var CENTANG = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function rp(n) { return 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID'); }
function num(v) { return Number(String(v == null ? '' : v).replace(/\D/g, '')) || 0; }
function ribu(n) { n = Math.round(Number(n) || 0); return n ? n.toLocaleString('id-ID') : ''; }
function hariIni() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function toast(m, jenis) { var t = document.createElement('div'); t.className = 'toast' + (jenis ? ' ' + jenis : ''); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }
function loading(on) { $('loading').classList.toggle('hide', !on); }
function norm(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('rp-in')) e.target.value = ribu(e.target.value.replace(/\D/g, '')); });

/* ---------- API ---------- */
function apiSiap() { return /^https:\/\/script\.google\.com\//.test(API_URL); }
function api(name, args) {
  if (!apiSiap()) return Promise.reject(new Error('Link API Kathina belum diisi di kode halaman ini'));
  args = args || {};
  if (name !== 'login') args.token = S.token;
  loading(true);
  return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: name, args: args }) })
    .then(function (r) { return r.json(); }, function () { throw new Error('Tidak bisa terhubung ke server. Cek internet.'); })
    .then(function (r) {
      loading(false);
      if (!r.ok) { if (r.error === 'SESI_HABIS') { keluarLokal(); Sesi.keluar([TOKEN_KEY, NAMA_KEY]); throw new Error('Sesi habis, silakan login lagi'); } throw new Error(r.error || 'Gagal'); }
      return JSON.parse(r.data);
    }, function (e) { loading(false); throw e; });
}
function muat() { return api('data').then(function (d) { S.data = d; render(); }).catch(function (e) { toast(e.message, 'err'); }); }

/* ---------- login ---------- */
function tampil(login) {
  $('login').classList.toggle('hide', !login);
  $('app').classList.toggle('hide', login);
  if (!login) { var n = Sesi.ambil(NAMA_KEY) || ''; $('nama').textContent = kapital(n); $('sapa').textContent = 'Selamat Bertugas' + (n ? ', ' + kapital(n) : '') + '. Pilih Menu di Bawah untuk Mulai.'; }
}
function keluarLokal() { S.token = ''; S.data = null; Sesi.hapus(TOKEN_KEY); Sesi.hapus(NAMA_KEY); tutupPop(); tampil(true); }
function salah(m) { $('lErr').textContent = m; $('lErr').classList.toggle('hide', !m); }
$('lLihat').addEventListener('click', function () { var p = $('lPw'), l = p.type === 'password'; p.type = l ? 'text' : 'password'; this.textContent = l ? 'Tutup' : 'Lihat'; });
$('fLogin').addEventListener('submit', function (e) {
  e.preventDefault(); salah('');
  var b = $('lBtn'); b.disabled = true; b.innerHTML = '<span class="spin"></span>Memeriksa…';
  api('login', { id: $('lId').value.trim(), password: $('lPw').value })
    .then(function (r) { S.token = r.token; Sesi.simpan(TOKEN_KEY, r.token); Sesi.simpan(NAMA_KEY, r.nama || ''); $('lPw').value = ''; tampil(false); muat(); })
    .catch(function (e) { salah(e.message); })
    .then(function () { b.disabled = false; b.textContent = 'Masuk'; });
});
/* Super Admin dari halaman ini = MODE LIHAT (tanpa login ulang, tidak bisa mengubah data).
   Server membuat sesi khusus "lihat saja"; semua perintah ubah/hapus ditolak untuk sesi ini. */
$('btnSuper').addEventListener('click', function (e) {
  e.preventDefault();
  var a = this, teks = a.textContent;
  a.textContent = 'Membuka…';
  api('viewer')
    .then(function (r) {
      try {
        // sesi Super Admin lama di tab ini dibatalkan di server sebelum diganti mode lihat
        var lama = Sesi.ambil('cirrus_kathina_admin_token');
        if (lama) fetch(API_URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: 'logout', args: { token: lama } }) }).catch(function () {});
        Sesi.simpan('cirrus_kathina_admin_token', r.token);
        Sesi.simpan('cirrus_kathina_admin_nama', r.nama || '');
        Sesi.simpan('cirrus_kathina_admin_lihat', '1');   // penanda: ikut dihapus saat panitia keluar
      } catch (er) {}
      location.href = a.href;
    })
    .catch(function (er) { a.textContent = teks; toast(er.message, 'err'); });
});
$('btnKeluar').addEventListener('click', function () {
  var j = api('logout'), kunci = [TOKEN_KEY, NAMA_KEY];
  if (Sesi.ambil('cirrus_kathina_admin_lihat')) kunci.push('cirrus_kathina_admin_token', 'cirrus_kathina_admin_nama', 'cirrus_kathina_admin_lihat');
  keluarLokal(); Sesi.keluar(kunci, j);
});
$('btnReload').addEventListener('click', function () { muat().then(function () { if (S.data) toast('Data Diperbarui', 'ok'); }); });
if (!apiSiap()) $('apiBelum').innerHTML = '<div class="alert">Link API Kathina belum diisi. Buka kode halaman ini, cari <b>API_URL</b>, lalu tempel link /exec dari Apps Script spreadsheet Kathina.</div>';

/* ---------- menu & popup ---------- */
document.querySelectorAll('[data-pop]').forEach(function (b) { b.addEventListener('click', function () { bukaPop(b.dataset.pop); }); });
function bukaPop(id) {
  tutupPop();
  $('popIsi').appendChild($(id));
  $('popCard').classList.toggle('lebar', id === 'pKonf');
  $('popOv').classList.remove('hide');
  if (id === 'pKonf') { $('kNama').value = ''; $('kSaran').innerHTML = ''; $('kHasil').innerHTML = ''; muat(); if (window.innerWidth > 620) setTimeout(function () { $('kNama').focus(); }, 60); }
}
function tutupPop() {
  var f = $('popIsi').firstElementChild;
  if (f) $('gudang').appendChild(f);
  $('popOv').classList.add('hide');
}
$('popX').addEventListener('click', tutupPop);
$('popOv').addEventListener('mousedown', function (e) { if (e.target === this) tutupPop(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tutupPop(); });

/* tombol pilihan: .bisa-kosong → klik lagi untuk batal pilih */
document.addEventListener('click', function (e) {
  var b = e.target.closest('.opsi button'); if (!b) return;
  var grup = b.parentNode, batal = grup.classList.contains('bisa-kosong') && b.classList.contains('on');
  Array.prototype.forEach.call(grup.children, function (x) { x.classList.toggle('on', x === b && !batal); });
  if (grup.id === 'bPaket') modeForm();
  if (grup.id === 'bOp') try { localStorage.setItem(OP_KEY, pilih('bOp')); } catch (er) {}
});
function pilih(id) { var b = $(id).querySelector('button.on'); return b ? b.dataset.v : ''; }
function setPilih(id, v) { Array.prototype.forEach.call($(id).children, function (x) { x.classList.toggle('on', x.dataset.v === v); }); }

/* ---------- ringkasan ---------- */
function render() {
  var d = S.data; if (!d) return;
  var r = d.ringkasan;
  $('stats').innerHTML =
    st('Paket Jubah', r.jubah, 'Paket', 'var(--saf)') + st('Voucher 3in1', r.voucher, 'Paket', 'var(--lotus)') +
    st('Cattupacaya', rp(r.catt), r.cattOrang + ' Donatur', 'var(--ungu)') +
    st('Belum Bayar', r.belumBayar, 'Donatur', 'var(--bad)') + st('Belum Ambil', r.belumAmbil, 'Donatur', 'var(--daun)');
  $('sync').textContent = 'Data Sheet: ' + d.waktu;
  $('dlNama').innerHTML = d.nama.map(function (n) { return '<option value="' + esc(n) + '">'; }).join('');
  if ($('kNama').value.trim() && !$('kHasil').innerHTML) saran();
  hitungTotal();
}
function st(l, v, sat, w) { return '<div class="st card" style="--a:' + w + '"><small>' + l + '</small><b>' + esc(v) + '</b><em>' + esc(sat) + '</em></div>'; }

/* ---------- 01 PEMBELIAN PAKET ---------- */
/* jumlah paket: ketik manual atau tombol − / + */
function jmlPaket() { return Math.max(0, parseInt(String($('bJml').value).replace(/\D/g, ''), 10) || 0); }
$('bJml').addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 4); hitungTotal(); });
$('bJml').addEventListener('blur', function () { if (jmlPaket() < 1) this.value = 1; hitungTotal(); });
document.querySelectorAll('.step button').forEach(function (b) {
  b.addEventListener('click', function () { $('bJml').value = Math.max(1, jmlPaket() + Number(b.dataset.d)); hitungTotal(); });
});
/* preview total = jumlah × harga paket (harga dari sheet) */
function hitungTotal() {
  var p = pilih('bPaket'), el = $('bTotal');
  if (p === 'Cattupacaya') return;
  var h = S.data && S.data.harga ? Number(S.data.harga[p]) || 0 : 0;
  if (!S.data) { el.className = 'total kosong'; el.textContent = 'Memuat Harga…'; $('bHarga').textContent = ''; return; }
  if (!h) { el.className = 'total kosong'; el.textContent = 'Harga ' + p + ' Belum Diisi di Sheet'; $('bHarga').textContent = 'Isi di Tab Penghitungan Kathina (Kotak Kuning Harga ' + (p === 'Jubah' ? 'Jubah' : 'Voucher') + ')'; return; }
  el.className = 'total'; el.textContent = rp(jmlPaket() * h);
  $('bHarga').textContent = jmlPaket() + ' × ' + rp(h) + ' per Paket';
}
$('bTgl').value = hariIni();
(function () { var op = ''; try { op = localStorage.getItem(OP_KEY) || ''; } catch (e) {} if (op) setPilih('bOp', op); })();
$('tChips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) $('tJml').value = ribu(b.dataset.v); });
function modeForm() {
  var p = pilih('bPaket'), catt = p === 'Cattupacaya';
  $('modePaket').classList.toggle('hide', catt);
  $('modeCatt').classList.toggle('hide', !catt);
  $('bHint').textContent = catt ? 'Dana Sukarela — Nominal Bebas' : p === 'Jubah' ? 'Paket Jubah — Isi Jumlah Paket' : 'Paket Voucher 3in1 — Isi Jumlah Paket';
  $('bSimpan').textContent = catt ? 'Simpan Cattupacaya' : 'Simpan Pembelian';
  $('bSimpan').classList.toggle('ungu', catt);
  hitungTotal();
}
modeForm();
$('fBeli').addEventListener('submit', function (e) {
  e.preventDefault();
  var paket = pilih('bPaket'), catt = paket === 'Cattupacaya', nama = $('bNama').value.trim(), op = pilih('bOp');
  if (catt && !num($('tJml').value)) { $('tJml').focus(); return toast('Isi Nominal Dana', 'err'); }
  if (!nama) { $('bNama').focus(); return toast('Isi Nama Donatur', 'err'); }
  if (!catt && jmlPaket() < 1) { $('bJml').focus(); return toast('Isi Jumlah Paket Minimal 1', 'err'); }
  if (!op) return toast('Pilih Operator: Admin 1 atau Admin 2', 'err');
  var umum = { tanggal: $('bTgl').value, nama: nama, hadir: pilih('bHadir'), catatan: $('bCat').value.trim(), operator: op };
  var req = catt
    ? api('catt', Object.assign(umum, { jumlah: num($('tJml').value), bayar: pilih('tBayar'), masuk: pilih('tMasuk') }))
    : api('beli', Object.assign(umum, { paket: paket, jumlah: jmlPaket(), bayar: pilih('bBayar'), ambil: pilih('bAmbil'), beli: pilih('bBeli'), metode: pilih('bMetode') }));
  var btn = $('bSimpan'); btn.disabled = true;
  req.then(function (r) {
      toast(catt ? 'Tersimpan: Cattupacaya ' + r.nama + ' ' + rp(num($('tJml').value)) : 'Tersimpan: ' + r.nama + ', ' + jmlPaket() + ' Paket ' + paket, 'ok');
      $('bNama').value = ''; $('bCat').value = ''; $('tJml').value = ''; $('bJml').value = '1'; hitungTotal();
      setPilih('bBayar', 'Belum'); setPilih('bAmbil', 'Belum'); setPilih('bMetode', ''); setPilih('bHadir', ''); setPilih('tMasuk', '');
      tutupPop(); muat();
    })
    .catch(function (e) { toast(e.message, 'err'); })
    .then(function () { btn.disabled = false; });
});

/* ---------- 02 KONFIRMASI DAN PENGECEKAN PAKET ---------- */
function saran() {
  var q = norm($('kNama').value), box = $('kSaran');
  $('kHasil').innerHTML = '';
  if (!q) { box.innerHTML = ''; return; }
  if (!S.data) { box.innerHTML = '<div class="kosong"><span class="spin d"></span> Memuat Daftar Nama</div>'; return; }
  var list = S.data.nama.map(function (n) { var k = norm(n); return { n: n, k: k, i: k.indexOf(q) }; })
    .filter(function (x) { return x.i > -1; })
    .sort(function (a, b) { return (a.k === q ? -1 : 0) - (b.k === q ? -1 : 0) || (a.i === 0 ? 0 : 1) - (b.i === 0 ? 0 : 1) || a.n.localeCompare(b.n); });
  if (!list.length) { box.innerHTML = '<div class="kosong">Nama "' + esc($('kNama').value.trim()) + '" Tidak Ditemukan di Data Paket.</div>'; return; }
  box.innerHTML = '<div class="saran"><div class="ket">' + (list.length > 1 ? list.length + ' Nama Cocok, Pilih Salah Satu:' : '1 Nama Cocok:') + '</div>' +
    list.slice(0, 30).map(function (x) {
      var a = x.n.slice(0, x.i), t = x.n.slice(x.i, x.i + q.length), z = x.n.slice(x.i + q.length);
      return '<button type="button" data-nama="' + esc(x.n) + '"><i>' + esc(x.n.charAt(0).toUpperCase()) + '</i><span>' + esc(a) + '<mark>' + esc(t) + '</mark>' + esc(z) + '</span><em>Pilih</em></button>';
    }).join('') + '</div>';
}
$('kNama').addEventListener('input', saran);
$('kSaran').addEventListener('click', function (e) { var b = e.target.closest('[data-nama]'); if (b) pilihNama(b.dataset.nama); });
function pilihNama(nama) {
  $('kNama').value = nama; $('kSaran').innerHTML = '';
  $('kHasil').innerHTML = '<div class="kosong"><span class="spin d"></span> Mengambil Data ' + esc(kapital(nama)) + '</div>';
  api('info', { nama: nama })
    .then(function (r) { $('kHasil').innerHTML = htmlKonf(r); })
    .catch(function (e) { $('kHasil').innerHTML = '<div class="err" style="margin-top:12px">' + esc(e.message) + '</div>'; });
}
function namaPaket(p) { return p === 'Jubah' ? 'Paket Jubah' : 'Paket Voucher'; }
/** tampilkan nama dengan huruf kapital di awal tiap kata */
function kapital(s) { return String(s || '').replace(/(^|[\s.(\-])(\S)/g, function (m, a, b) { return a + b.toUpperCase(); }); }
function cekHtml(x, jenis) {
  var sudah = jenis === 'bayar' ? x.bayar : x.ambil;
  if (sudah >= x.jumlah) return '<span class="cek done"><span class="box">' + CENTANG + '</span>' + (jenis === 'bayar' ? 'Pembayaran Diterima' : 'Paket Sudah Diambil') + '</span>';
  return '<button type="button" class="cek" data-konf="' + jenis + '" data-paket="' + esc(x.paket) + '"><span class="box"></span>' +
    (jenis === 'bayar' ? 'Konfirmasi Pembayaran' : 'Konfirmasi Pengambilan Paket') + (sudah ? '<small>(' + esc(sudah + '/' + x.jumlah) + ')</small>' : '') + '</button>';
}
function htmlKonf(r) {
  S.konf = r;
  return '<div class="hasil"><p class="nm">' + esc(kapital(r.nama)) + '</p><p class="tot">Total ' + esc(r.jumlah) + ' Paket</p>' +
    r.paket.map(function (x) {
      return '<div class="pr" style="--a:' + (x.paket === 'Jubah' ? 'var(--saf)' : 'var(--lotus)') + '"><span class="pk"><b>' + esc(x.jumlah) + '</b>' + namaPaket(x.paket) + '</span>' + cekHtml(x, 'bayar') + cekHtml(x, 'ambil') + '</div>';
    }).join('') + '<div class="ganti"><button type="button" id="kLain">Cari Nama Lain</button></div></div>';
}
$('kHasil').addEventListener('click', function (e) {
  if (e.target.id === 'kLain') { $('kNama').value = ''; $('kSaran').innerHTML = ''; $('kHasil').innerHTML = ''; $('kNama').focus(); return; }
  var b = e.target.closest('[data-konf]'); if (!b || !S.konf) return;
  var r = S.konf, jenis = b.dataset.konf, paket = b.dataset.paket;
  var x = r.paket.filter(function (p) { return p.paket === paket; })[0], isi = x.jumlah + ' Paket ' + paket;
  var tanya = jenis === 'bayar'
    ? 'Konfirmasi pembayaran DITERIMA untuk ' + r.nama + ' (' + isi + ')?\nStatus Pembayaran di sheet akan diubah menjadi "Sudah".'
    : (x.bayar >= x.jumlah ? '' : 'PERHATIAN: pembayaran ' + isi + ' atas nama ' + r.nama + ' BELUM diterima.\n\n') +
      'Konfirmasi ' + isi + ' SUDAH DIAMBIL oleh ' + r.nama + '?\nStatus Pengambilan di sheet akan diubah menjadi "Sudah".';
  if (!confirm(tanya)) return;
  b.disabled = true; b.innerHTML = '<span class="spin d"></span> Menyimpan…';
  api('konfirmasi', { nama: r.nama, jenis: jenis, paket: paket })
    .then(function (y) { toast((jenis === 'bayar' ? 'Pembayaran Diterima: ' : 'Paket Sudah Diambil: ') + y.nama + ', ' + isi, 'ok'); $('kHasil').innerHTML = htmlKonf(y); muat(); })
    .catch(function (e) { toast(e.message, 'err'); $('kHasil').innerHTML = htmlKonf(r); });
});

/* ---------- mulai ---------- */
if (S.token && apiSiap()) {
  tampil(false);
  api('cek').then(function (r) { if (r.nama) { Sesi.simpan(NAMA_KEY, r.nama); tampil(false); } muat(); }).catch(function () {});
} else tampil(true);
