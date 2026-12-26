/* =================================================================
   PENGATURAN — link /exec Apps Script spreadsheet "Kathina" (sama dengan halaman /kathina)
   ================================================================= */
var API_URL = 'https://script.google.com/macros/s/AKfycbyfG3e_qNfHMODoI8hS1AneIXF73llJB38dWCmJcFbhUh-ljKyc-ZChWeQUWzh2XnKW/exec';
/* ================================================================= */
var PER_HAL = 15;
var TOKEN_KEY = 'cirrus_kathina_admin_token', NAMA_KEY = 'cirrus_kathina_admin_nama';
var S = { viewer: false, token: Sesi.ambil(TOKEN_KEY) || '', rekap: null, bagi: null, hal: 1, filter: '', cari: '', tab: 'rekap', edit: {}, ubah: {} };
var WARNA = { 'Jubah': 'var(--jubah)', 'Voucher 3in1': 'var(--voucher)', 'Cattupacaya': 'var(--catt)' };
var SATUAN = { 'Jubah': 'Paket', 'Voucher 3in1': 'Paket', 'Cattupacaya': 'Donatur' };
var PILIHAN = {
  metode: { paket: ['Transfer', 'Cash', 'QRIS'], catt: ['QRIS', 'Cash', 'Transfer'] },
  bayar: ['Sudah', 'Belum'], ambil: ['Sudah', 'Belum'], masuk: ['Sudah', 'Belum'],
  hadir: ['Hadir', 'Diwakili'], operator: ['Admin 1', 'Admin 2']
};
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ribu(n) { return Math.round(Number(n) || 0).toLocaleString('id-ID'); }
function rp(n) { return 'Rp' + ribu(n); }
function tgl(s) { var p = String(s || '').split('-'); return p.length < 3 ? '-' : (+p[2]) + '/' + (+p[1]) + '/' + esc(p[0]); }
function persen(x) { return Math.round((Number(x) || 0) * 1000) / 10 + '%'; }
function norm(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }
function toast(m, j) { var t = document.createElement('div'); t.className = 'toast' + (j ? ' ' + j : ''); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }
function loading(on) { $('loading').classList.toggle('hide', !on); }
var STRIP = '<span class="muted">-</span>';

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
      if (!r.ok) { if (r.error === 'SESI_HABIS') { S.ubah = {}; S.edit = {}; keluarLokal(); Sesi.keluar([TOKEN_KEY, NAMA_KEY]); throw new Error('Sesi habis, silakan login lagi'); } throw new Error(r.error || 'Gagal'); }
      return JSON.parse(r.data);
    }, function (e) { loading(false); throw e; });
}
function muat() {
  return api('rekap').then(function (d) { S.rekap = d; S.edit = {}; S.ubah = {}; renderRekap(); if (S.tab === 'bagi') muatBagi(); })
    .catch(function (e) { toast(e.message, 'err'); });
}
function muatBagi() { return api('pembagian').then(function (d) { S.bagi = d; renderBagi(); }).catch(function (e) { toast(e.message, 'err'); }); }

/* ---------- perubahan belum disimpan ---------- */
function jmlBelumSimpan() { return Object.keys(S.ubah).filter(function (k) { return Object.keys(S.ubah[k]).length; }).length; }
function adaPerubahan() { return jmlBelumSimpan() > 0; }
window.addEventListener('beforeunload', function (e) { if (adaPerubahan()) { e.preventDefault(); e.returnValue = ''; } });
/** jalankan aksi; kalau ada perubahan belum disimpan → tanya dulu */
function lanjut(aksi) {
  if (!adaPerubahan()) return aksi();
  popup('kuning', '!', 'Perubahan Belum Disimpan', 'Ada ' + jmlBelumSimpan() + ' data yang sudah diubah tapi belum disimpan ke sheet. Tinggalkan tanpa menyimpan?', '',
    'Tetap di Sini', 'Tinggalkan', 'btn merah', function () { S.ubah = {}; S.edit = {}; aksi(); });
}
function popup(warna, tanda, judul, teks, detail, tBatal, tOk, kelasOk, onOk) {
  var d = document.createElement('div'); d.className = 'ov';
  d.innerHTML = '<div class="pop" role="alertdialog" aria-modal="true"><div class="tanda ' + warna + '">' + tanda + '</div><h3>' + esc(judul) + '</h3><p>' + esc(teks) + '</p>' + (detail ? '<div class="detail">' + detail + '</div>' : '') +
    '<div class="acts"><button type="button" class="btn line" data-x>' + esc(tBatal) + '</button><button type="button" class="' + kelasOk + '" data-ok>' + esc(tOk) + '</button></div></div>';
  d.addEventListener('click', function (ev) {
    if (ev.target === d || ev.target.closest('[data-x]')) return d.remove();
    var ok = ev.target.closest('[data-ok]'); if (ok) onOk(ok, function () { d.remove(); });
  });
  document.body.appendChild(d);
  d.querySelector('[data-x]').focus();
  return d;
}
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = document.querySelector('.ov'); if (o) o.remove(); } });

/* ---------- login ---------- */
function tampil(login) {
  $('login').classList.toggle('hide', !login); $('app').classList.toggle('hide', login);
  if (!login) $('nama').textContent = Sesi.ambil(NAMA_KEY) || '';
}
function keluarLokal() { S.token = ''; Sesi.hapus(TOKEN_KEY); Sesi.hapus(NAMA_KEY); barSimpan(); tampil(true); }
function salah(m) { $('lErr').textContent = m; $('lErr').classList.toggle('hide', !m); }
$('lLihat').addEventListener('click', function () { var p = $('lPw'), l = p.type === 'password'; p.type = l ? 'text' : 'password'; this.textContent = l ? 'Tutup' : 'Lihat'; });
$('fLogin').addEventListener('submit', function (e) {
  e.preventDefault(); salah('');
  var b = $('lBtn'); b.disabled = true; b.innerHTML = '<span class="spin"></span>Memeriksa';
  api('login', { id: $('lId').value.trim(), password: $('lPw').value })
    .then(function (r) { S.token = r.token; Sesi.simpan(TOKEN_KEY, r.token); Sesi.hapus('cirrus_kathina_admin_lihat'); Sesi.simpan(NAMA_KEY, r.nama || ''); $('lPw').value = ''; S.viewer = false; terapkanMode(); tampil(false); muat(); })
    .catch(function (e) { salah(e.message); })
    .then(function () { b.disabled = false; b.textContent = 'Masuk'; });
});
$('btnKeluar').addEventListener('click', function () { lanjut(function () { var j = api('logout'); keluarLokal(); Sesi.keluar([TOKEN_KEY, NAMA_KEY], j); }); });
$('btnReload').addEventListener('click', function () { lanjut(function () { muat().then(function () { if (S.rekap) toast('Data diperbarui', 'ok'); }); }); });
$('btnMenu').addEventListener('click', function (e) { if (adaPerubahan()) { e.preventDefault(); var url = this.href; lanjut(function () { location.href = url; }); } });
if (!apiSiap()) $('apiBelum').innerHTML = '<div class="alert">Link API Kathina belum diisi. Cari <b>API_URL</b> di kode halaman ini.</div>';

/* ---------- tab ---------- */
$('tabs').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b || b.dataset.t === S.tab) return;
  lanjut(function () {
    S.tab = b.dataset.t;
    Array.prototype.forEach.call($('tabs').children, function (x) { x.classList.toggle('on', x === b); });
    document.querySelectorAll('[data-p]').forEach(function (p) { p.classList.toggle('hide', p.dataset.p !== S.tab); });
    if (S.rekap) renderJual();
    if (S.tab === 'bagi') muatBagi();
    if (S.tab === 'cetak') bukaCetak();
  });
});

/* ---------- REKAP & PENJUALAN ---------- */
function renderRekap() {
  var d = S.rekap, rows = d.baris, grup = {};
  ['Jubah', 'Voucher 3in1', 'Cattupacaya'].forEach(function (k) { grup[k] = { qty: 0, QRIS: 0, Cash: 0, Transfer: 0, lain: 0, total: 0 }; });
  rows.forEach(function (r) {
    var g = grup[r.jenis]; if (!g) return;
    g.qty += r.jenis === 'Cattupacaya' ? 1 : Number(r.jumlah) || 0;
    if (r.metode === 'QRIS' || r.metode === 'Cash' || r.metode === 'Transfer') g[r.metode] += r.nominal; else g.lain += r.nominal;
    g.total += r.nominal;
  });
  var tot = { QRIS: 0, Cash: 0, Transfer: 0, lain: 0, total: 0 }, adaLain = false;
  Object.keys(grup).forEach(function (k) { var g = grup[k]; ['QRIS', 'Cash', 'Transfer', 'lain', 'total'].forEach(function (m) { tot[m] += g[m]; }); if (g.lain) adaLain = true; });
  $('thLain').classList.toggle('hide', !adaLain);
  $('tRekap').innerHTML = Object.keys(grup).map(function (k) {
    var g = grup[k];
    return '<tr><td class="nw"><span class="dot" style="--a:' + WARNA[k] + '"></span>' + esc(k) + '</td><td class="q">' + g.qty + '<small>' + SATUAN[k] + '</small></td>' +
      '<td class="n">' + ribu(g.QRIS) + '</td><td class="n">' + ribu(g.Cash) + '</td><td class="n">' + ribu(g.Transfer) + '</td>' +
      (adaLain ? '<td class="n" style="color:var(--bad)">' + ribu(g.lain) + '</td>' : '') + '<td class="n"><b>' + ribu(g.total) + '</b></td></tr>';
  }).join('') +
    '<tr class="tot"><td>Total</td><td class="q"></td><td class="n">' + ribu(tot.QRIS) + '</td><td class="n">' + ribu(tot.Cash) + '</td><td class="n">' + ribu(tot.Transfer) + '</td>' +
    (adaLain ? '<td class="n" style="color:var(--bad)">' + ribu(tot.lain) + '</td>' : '') + '<td class="n">' + ribu(tot.total) + '</td></tr>';
  $('sTrx').textContent = rows.length;
  $('sDana').textContent = rp(tot.total);
  $('sync').textContent = 'Data Sheet: ' + d.waktu + (d.harga && (!d.harga['Jubah'] || !d.harga['Voucher 3in1']) ? ' · Harga paket di sheet belum lengkap, nominal paket dihitung Rp0' : '');
  renderJual();
}
function terfilter() {
  var q = norm(S.cari);
  return S.rekap.baris.filter(function (r) { return (!S.filter || r.jenis === S.filter) && (!q || norm(r.nama).indexOf(q) > -1); });
}
function pill(v) { return v ? '<span class="pill ' + esc(v) + '">' + esc(v) + '</span>' : STRIP; }
function nilai(idx, f) { var u = S.ubah[idx]; return u && f in u ? u[f] : S.rekap.baris[idx][f]; }
/** sel yang bisa diubah: dropdown kalau baris sedang diedit atau isiannya masih kosong */
function sel(idx, f, tampilan) {
  var r = S.rekap.baris[idx], v = nilai(idx, f), asli = r[f];
  if (S.viewer) return asli ? tampilan(asli) : STRIP;
  if (!S.edit[idx] && asli) return tampilan(v);
  var list = f === 'metode' ? PILIHAN.metode[r.jenis === 'Cattupacaya' ? 'catt' : 'paket'] : PILIHAN[f];
  var berubah = S.ubah[idx] && f in S.ubah[idx];
  return '<select class="pilih' + (berubah ? ' berubah' : !v ? ' kosong-pil' : '') + '" data-i="' + idx + '" data-f="' + f + '"><option value="">' + (v ? '-' : 'Pilih') + '</option>' +
    list.map(function (o) { return '<option' + (o === v ? ' selected' : '') + ' value="' + esc(o) + '">' + esc(f === 'metode' && o === 'Transfer' ? 'TF' : o) + '</option>'; }).join('') + '</select>';
}
function renderJual() {
  var list = terfilter(), n = list.length, maxHal = Math.max(1, Math.ceil(n / PER_HAL));
  if (S.hal > maxHal) S.hal = maxHal;
  var awal = (S.hal - 1) * PER_HAL, isi = list.slice(awal, awal + PER_HAL);
  $('judulJual').textContent = 'Penjualan (' + n + ' Transaksi)';
  $('tJual').innerHTML = isi.length ? isi.map(function (r, i) {
    var catt = r.jenis === 'Cattupacaya', idx = S.rekap.baris.indexOf(r);
    var dirty = S.ubah[idx] && Object.keys(S.ubah[idx]).length, edit = S.edit[idx];
    var metodeTampil = function (v) { return esc(v === 'Transfer' ? 'TF' : v); };
    var teks = function (v) { return esc(v); };
    var op = function (v) { return '<span class="pill ' + (v === 'Admin 2' ? 'op2' : 'op') + '">' + esc(v) + '</span>'; };
    return '<tr class="' + (dirty ? 'dirty' : edit ? 'edit' : '') + '"><td class="muted">' + (awal + i + 1) + '</td><td class="nw">' + tgl(r.tanggal) + '</td><td class="nw"><b>' + esc(r.nama) + '</b></td>' +
      '<td class="nw"><span class="dot" style="--a:' + WARNA[r.jenis] + '"></span>' + esc(r.jenis) + '</td>' +
      '<td>' + sel(idx, 'metode', metodeTampil) + '</td>' +
      '<td class="c">' + (catt ? STRIP : esc(r.jumlah)) + '</td><td class="n">' + ribu(r.nominal) + '</td>' +
      '<td class="c">' + (catt ? STRIP : sel(idx, 'bayar', pill)) + '</td><td class="c">' + (catt ? STRIP : sel(idx, 'ambil', pill)) + '</td>' +
      '<td class="c">' + (r.beli ? esc(r.beli) : STRIP) + '</td><td class="c">' + (catt ? sel(idx, 'masuk', pill) : STRIP) + '</td>' +
      '<td>' + sel(idx, 'hadir', teks) + '</td><td class="cat">' + (r.catatan ? esc(r.catatan) : STRIP) + '</td>' +
      '<td class="c">' + sel(idx, 'operator', op) + '</td>' +
      (S.viewer ? '<td></td>' : '<td><div class="aksi">' + (dirty ? '<button class="simpan1" type="button" data-s="' + idx + '">Simpan</button>' : '') +
        '<button class="ubah" type="button" data-e="' + idx + '">' + (edit || dirty ? 'Batal' : 'Ubah') + '</button>' +
        '<button class="hapus" type="button" data-h="' + idx + '">Hapus</button></div></td>') + '</tr>';
  }).join('') : '<tr><td colspan="15" class="kosong">' + (S.rekap.baris.length ? 'Tidak ada data yang cocok.' : 'Belum ada data penjualan.') + '</td></tr>';
  $('halInfo').textContent = n ? 'Menampilkan ' + (awal + 1) + '–' + (awal + isi.length) + ' dari ' + n + ' · halaman ' + S.hal + ' dari ' + maxHal : '';
  var nav = '<button type="button" data-h="' + (S.hal - 1) + '"' + (S.hal <= 1 ? ' disabled' : '') + '>Sebelumnya</button>';
  for (var h = 1; h <= maxHal; h++) {
    if (maxHal > 9 && h !== 1 && h !== maxHal && Math.abs(h - S.hal) > 2) { if (h === 2 || h === maxHal - 1) nav += '<button type="button" disabled>…</button>'; continue; }
    nav += '<button type="button" data-h="' + h + '"' + (h === S.hal ? ' class="on"' : '') + '>' + h + '</button>';
  }
  nav += '<button type="button" data-h="' + (S.hal + 1) + '"' + (S.hal >= maxHal ? ' disabled' : '') + '>Berikutnya</button>';
  $('halNav').innerHTML = nav;
  barSimpan();
}
function barSimpan() {
  var n = jmlBelumSimpan();
  $('barSimpan').classList.toggle('hide', !n || !S.token);
  $('barTeks').textContent = n + ' Data Diubah, Belum Disimpan';
}
$('halNav').addEventListener('click', function (e) {
  var b = e.target.closest('[data-h]'); if (!b || b.disabled) return;
  lanjut(function () { S.hal = +b.dataset.h; renderJual(); });
});
$('cari').addEventListener('input', function () { S.cari = this.value; S.hal = 1; if (S.rekap) renderJual(); });
$('filter').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  S.filter = b.dataset.f; S.hal = 1;
  Array.prototype.forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); });
  if (S.rekap) renderJual();
});

/* ---------- ubah isian ---------- */
$('tJual').addEventListener('change', function (e) {
  var s = e.target.closest('select.pilih'); if (!s) return;
  var idx = +s.dataset.i, f = s.dataset.f, asli = S.rekap.baris[idx][f] || '';
  S.ubah[idx] = S.ubah[idx] || {};
  if (s.value === asli) delete S.ubah[idx][f]; else S.ubah[idx][f] = s.value;
  renderJual();
});
$('tJual').addEventListener('click', function (e) {
  var b;
  if ((b = e.target.closest('[data-e]'))) {   // Ubah / Batal
    var i = +b.dataset.e;
    if (S.edit[i] || (S.ubah[i] && Object.keys(S.ubah[i]).length)) { delete S.edit[i]; delete S.ubah[i]; } else S.edit[i] = true;
    return renderJual();
  }
  if ((b = e.target.closest('[data-s]'))) return simpanBaris([+b.dataset.s], b);
  if ((b = e.target.closest('[data-h]'))) return hapus(+b.dataset.h);
});
function simpanBaris(list, btn) {
  list = list.filter(function (i) { return S.ubah[i] && Object.keys(S.ubah[i]).length; });
  if (!list.length) return;
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin"></span>'; }
  var gagal = [], ok = 0;
  var jalan = list.reduce(function (p, i) {
    return p.then(function () {
      var r = S.rekap.baris[i];
      return api('ubah', Object.assign({ jenis: r.jenis, row: r.row, nama: r.nama }, S.ubah[i]))
        .then(function () { ok++; }, function (er) { gagal.push(r.nama + ': ' + er.message); });
    });
  }, Promise.resolve());
  jalan.then(function () {
    if (gagal.length) toast('Gagal menyimpan ' + gagal.length + ' data. ' + gagal[0], 'err');
    else toast(ok + ' data tersimpan ke sheet', 'ok');
    S.ubah = {}; S.edit = {};
    return muat();
  }).then(function () { if (btn) btn.disabled = false; });
}
$('barSimpanBtn').addEventListener('click', function () { var b = this; simpanBaris(Object.keys(S.ubah).map(Number), b); });
$('barBatal').addEventListener('click', function () { S.ubah = {}; S.edit = {}; renderJual(); });

/* ---------- hapus ---------- */
function hapus(i) {
  var r = S.rekap.baris[i]; if (!r) return;
  popup('merah', '!', 'Anda yakin menghapus ini?', 'Data akan terhapus permanen.',
    '<b>' + esc(r.nama) + '</b><br>' + esc(r.jenis) + (r.jenis === 'Cattupacaya' ? '' : ' · ' + esc(r.jumlah) + ' Paket') + ' · ' + rp(r.nominal) + '<br><span class="muted">' + tgl(r.tanggal) + (r.operator ? ' · ' + esc(r.operator) : '') + '</span>',
    'Batal', 'Hapus', 'btn merah', function (ok, tutup) {
      ok.disabled = true; ok.innerHTML = '<span class="spin"></span> Menghapus';
      api('hapus', { jenis: r.jenis, row: r.row, nama: r.nama })
        .then(function (x) { tutup(); toast(x.ket || 'Data dihapus', 'ok'); return muat(); })
        .catch(function (er) { tutup(); toast(er.message, 'err'); });
    });
}

/* ---------- PEMBAGIAN ---------- */
var tBhikkhu = null;
function setBhikkhu(n) {
  n = Math.max(1, Math.min(15, n));
  $('bJml').value = n;
  clearTimeout(tBhikkhu);
  $('bStat').innerHTML = '<span style="color:var(--mute)">Menyimpan…</span>';
  tBhikkhu = setTimeout(function () {
    api('bhante', { jumlah: n })
      .then(function (d) { S.bagi = d; renderBagi(); $('bStat').innerHTML = '<span style="color:var(--ok)">Tersimpan di Sheet</span>'; })
      .catch(function (e) { $('bStat').innerHTML = '<span style="color:var(--bad)">' + esc(e.message) + '</span>'; });
  }, 700);
}
document.querySelectorAll('.step button').forEach(function (b) {
  b.addEventListener('click', function () { setBhikkhu((parseInt($('bJml').value, 10) || 0) + Number(b.dataset.d)); });
});
$('bJml').addEventListener('input', function () {
  this.value = this.value.replace(/\D/g, '').slice(0, 2);
  var n = parseInt(this.value, 10);
  if (n >= 1 && n <= 15) setBhikkhu(n);
});
$('bJml').addEventListener('blur', function () { var n = parseInt(this.value, 10); if (!(n >= 1 && n <= 15)) setBhikkhu(n > 15 ? 15 : 1); });
function ketPersen(list, label) { return list.map(function (x, i) { return persen(x.persen) + ' ' + label[i]; }).join(' · '); }
/** angka dari server dipastikan benar-benar angka sebelum dipakai di tampilan */
function qtyBagi(b) { var q = b.qty || {}; return { jubah: Number(q.jubah) || 0, voucher: Number(q.voucher) || 0, catt: Number(q.catt) || 0 }; }
function renderBagi() {
  var b = S.bagi, q = qtyBagi(b);
  if (document.activeElement !== $('bJml')) $('bJml').value = b.bhante || '';
  var baris = [
    { n: 'Jubah', w: 'var(--jubah)', ket: ketPersen(b.jubah, ['STI', 'Cetiya']), qty: q.jubah, sat: 'Paket', tot: b.total.jubah, v: [b.jubah[0].nilai, b.jubah[1].nilai, 0] },
    { n: 'Voucher 3in1', w: 'var(--voucher)', ket: b.porsi ? ketPorsi(b.porsi) : ketPersen(b.voucher, ['STI', 'Cetiya']), qty: q.voucher, sat: 'Paket', tot: b.total.voucher, v: [b.voucher[0].nilai, b.voucher[1].nilai, 0] },
    { n: 'Cattupacaya', w: 'var(--catt)', ket: ketPersen(b.catt, ['STI', 'Cetiya', 'Bhikkhu']), qty: q.catt, sat: 'Donatur', tot: b.total.catt, v: [b.catt[0].nilai, b.catt[1].nilai, b.catt[2].nilai] }
  ];
  var jml = [0, 0, 0, 0];
  $('bTabel').innerHTML = baris.map(function (x) {
    jml[0] += x.tot; x.v.forEach(function (v, i) { jml[i + 1] += v; });
    return '<tr><td class="sumber"><b><span class="dot" style="--a:' + x.w + '"></span>' + x.n + '</b><small>' + esc(x.ket) + '</small></td>' +
      '<td class="q">' + (x.qty || 0) + '<small>' + x.sat + '</small></td><td class="n">' + ribu(x.tot) + '</td>' +
      x.v.map(function (v) { return '<td class="n">' + ribu(v) + '</td>'; }).join('') + '</tr>';
  }).join('') +
    '<tr class="tot"><td>Total</td><td class="q"></td>' + jml.map(function (v) { return '<td class="n">' + ribu(v) + '</td>'; }).join('') + '</tr>';
  var n = Math.min(15, Number(b.bhante) || 0), bagian = b.catt[2].nilai;
  $('perBesar').textContent = n ? rp(b.perBhante) : '-';
  $('perKet').textContent = rp(bagian) + ' (' + persen(b.catt[2].persen) + ' Cattupacaya) ÷ ' + (n || '?') + ' Bhikkhu' + (b.cattLangsung ? ' · Termasuk Cattupacaya Langsung ' + rp(b.cattLangsung) : '');
  var g = '';
  for (var i = 1; i <= n; i++) g += '<div><span>Bhikkhu ' + i + '</span><b>' + rp(b.perBhante) + '</b></div>';
  $('perGrid').innerHTML = g || '<div><span>Isi Jumlah Bhikkhu Hadir di atas</span><b></b></div>';
  $('bGrand').textContent = rp(b.total.grand);
  renderPorsi();
}

/* ---------- porsi Voucher 3in1 per lembar ---------- */
var PORSI = [['pKes', 'kesehatan', 'pKesehatan'], ['pKeb', 'kebersihan', 'pKebersihan'], ['pPen', 'penerangan', 'pPenerangan']];
var tPorsi = null;
function angka(v) { return Number(String(v == null ? '' : v).replace(/\D/g, '')) || 0; }
function ketPorsi() { return 'Kesehatan 100% STI · Kebersihan 100% Cetiya · Penerangan 100% Cetiya'; }
function hargaVoucher() { return S.bagi && S.bagi.harga ? Number(S.bagi.harga['Voucher 3in1']) || 0 : 0; }
/** harga Voucher 3in1 = jumlah ketiga voucher, plus jumlah terkumpul (dari isian di layar) */
function hitungPorsi() {
  var v = PORSI.map(function (x) { return angka($(x[0]).value); }), tot = v[0] + v[1] + v[2];
  var q = S.bagi ? qtyBagi(S.bagi).voucher : 0;
  var c = $('porsiCek'); c.className = 'cekp ok';
  c.textContent = 'Harga Voucher 3in1 per Lembar: ' + rp(tot) + ' (Otomatis dari Jumlah Ketiga Voucher)';
  $('porsiKumpul').innerHTML = 'Terkumpul dari ' + q + ' Lembar: Kesehatan <b>' + rp(q * v[0]) + '</b> untuk STI · Kebersihan <b>' + rp(q * v[1]) + '</b> dan Penerangan <b>' + rp(q * v[2]) + '</b> untuk Cetiya';
}
function renderPorsi() {
  var p = S.bagi && S.bagi.porsi, aktif = !!p;
  PORSI.forEach(function (x) {
    var el = $(x[0]); el.disabled = !aktif || S.viewer;
    if (aktif && document.activeElement !== el && !tPorsi) el.value = p[x[1]] ? Math.round(p[x[1]]).toLocaleString('id-ID') : '0';
  });
  if (!aktif) { $('porsiStat').textContent = 'Jalankan perbaruiSheetKathina di Apps Script'; $('porsiCek').textContent = ''; $('porsiKumpul').textContent = ''; return; }
  hitungPorsi();
}
PORSI.forEach(function (x) {
  $(x[0]).addEventListener('input', function () {
    this.value = angka(this.value) ? angka(this.value).toLocaleString('id-ID') : '';
    hitungPorsi();
    clearTimeout(tPorsi);
    $('porsiStat').innerHTML = 'Menyimpan…';
    tPorsi = setTimeout(function () {
      var data = {}; PORSI.forEach(function (y) { data[y[1]] = angka($(y[0]).value); });
      api('porsi', data)
        .then(function (d) { tPorsi = null; S.bagi = d; renderBagi(); $('porsiStat').innerHTML = '<span style="color:var(--ok)">Tersimpan di Sheet</span>'; })
        .catch(function (e) { tPorsi = null; $('porsiStat').innerHTML = '<span style="color:var(--bad)">' + esc(e.message) + '</span>'; });
    }, 900);
  });
});

/* ---------- CETAK PDF ---------- */
var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
var BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var KOP_ID = { nama: 'kNamaV', alamat: 'kAlamat', telp: 'kTelp', email: 'kEmail', judul: 'kJudul', be: 'kBE', masehi: 'kMasehi', tanggal: 'kTgl', kota: 'kKota', ketua: 'kKetua', mengetahui: 'kTahu' };
S.kopDimuat = false;
function tglPanjang(s, hari) {
  var p = String(s || '').split('-'); if (p.length < 3) return '';
  var d = new Date(+p[0], +p[1] - 1, +p[2]);
  return (hari ? HARI[d.getDay()] + ', ' : '') + d.getDate() + ' ' + BLN[d.getMonth()] + ' ' + d.getFullYear();
}
function bacaKop() { var o = {}; Object.keys(KOP_ID).forEach(function (k) { o[k] = $(KOP_ID[k]).value.trim(); }); return o; }
function isiKop(o) {
  o = o || {};
  Object.keys(KOP_ID).forEach(function (k) { $(KOP_ID[k]).value = o[k] || ''; });
  if (!$('kNamaV').value) $('kNamaV').value = 'Cetiya Cagadhamma';
  if (!$('kJudul').value) $('kJudul').value = 'Sanghadana Masa Kathina';
  hariKop();
}
function hariKop() { $('kHari').textContent = tglPanjang($('kTgl').value, true); }
$('kTgl').addEventListener('change', function () {
  hariKop();
  var y = +String(this.value).slice(0, 4);
  if (y) { $('kMasehi').value = y; if (!$('kBE').value || +$('kBE').value - 544 !== y) $('kBE').value = y + 544; }   // BE = Masehi + 544
});
$('kMasehi').addEventListener('input', function () { this.value = this.value.replace(/\D/g, ''); var y = +this.value; if (y > 1900) $('kBE').value = y + 544; });
$('kBE').addEventListener('input', function () { this.value = this.value.replace(/\D/g, ''); });
function bukaCetak() {
  var tugas = [S.rekap ? null : muat(), muatBagi()];
  if (!S.kopDimuat) tugas.push(api('kop').then(function (k) { S.kopDimuat = true; isiKop(k); }).catch(function (e) { isiKop({}); toast(e.message, 'err'); }));
  Promise.all(tugas).then(ringkasCetak);
}
function ringkasCetak() {
  if (!S.bagi || !S.rekap) return;
  var b = S.bagi, q = qtyBagi(b);
  $('ringkasCetak').innerHTML =
    '<div><small>Dana Jubah</small><b>' + rp(b.total.jubah) + '</b> <span class="muted">· ' + (q.jubah || 0) + ' Paket</span></div>' +
    '<div><small>Dana Voucher 3in1</small><b>' + rp(b.total.voucher) + '</b> <span class="muted">· ' + (q.voucher || 0) + ' Paket</span></div>' +
    '<div><small>Cattupacaya</small><b>' + rp(b.total.catt) + '</b></div>' +
    '<div><small>Total Hasil Sanghadana</small><b>' + rp(b.total.grand) + '</b></div>';
}
function simpanKop(diam) {
  return api('kop', { simpan: bacaKop() }).then(function () { if (!diam) toast('Data Kop Tersimpan', 'ok'); });
}
$('btnSimpanKop').addEventListener('click', function () { simpanKop().catch(function (e) { toast(e.message, 'err'); }); });
$('btnCetak').addEventListener('click', function () {
  var k = bacaKop();
  if (!k.nama) { $('kNamaV').focus(); return toast('Isi nama vihara/cetiya', 'err'); }
  if (!k.tanggal) { $('kTgl').focus(); return toast('Isi tanggal pelaksanaan Kathina', 'err'); }
  var btn = this; btn.disabled = true; btn.innerHTML = '<span class="spin"></span> Menyiapkan PDF';
  // buka jendela dulu (supaya tidak diblokir browser), isi setelah data terbaru diambil
  var w = window.open('', '_blank');
  Promise.all([S.viewer ? null : simpanKop(true).catch(function () {}), logoData(), api('rekap').then(function (d) { S.rekap = d; }), api('pembagian').then(function (d) { S.bagi = d; })])
    .then(function () {
      ringkasCetak();
      var html = laporanHtml(k);
      var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      (w || window).location.href = url;
      if (w) setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    })
    .catch(function (e) { if (w) w.close(); toast(e.message, 'err'); })
    .then(function () { btn.disabled = false; btn.textContent = 'Cetak PDF'; });
});
/** logo disisipkan langsung ke PDF (data URL) supaya pasti tampil */
function logoData() {
  if (S.logoData) return Promise.resolve();
  return fetch('../../kathina/logo-cetiya.png').then(function (r) { return r.blob(); }).then(function (b) {
    return new Promise(function (ok) { var f = new FileReader(); f.onload = function () { S.logoData = f.result; ok(); }; f.onerror = function () { ok(); }; f.readAsDataURL(b); });
  }).catch(function () {});
}
/** gabung donatur dengan nama sama (huruf besar/kecil diabaikan) */
function daftarDonatur(jenis) {
  var peta = {}, urut = [];
  S.rekap.baris.forEach(function (r) {
    if (r.jenis !== jenis) return;
    var k = norm(r.nama);
    if (!peta[k]) { peta[k] = { nama: r.nama, jumlah: 0, nominal: 0 }; urut.push(peta[k]); }
    peta[k].jumlah += jenis === 'Cattupacaya' ? 1 : Number(r.jumlah) || 0;
    peta[k].nominal += r.nominal;
  });
  return urut.sort(function (a, b) { return a.nama.localeCompare(b.nama, 'id'); });
}
/** judul laporan: pakai persis yang diketik; kata "Laporan" hanya ditambahkan kalau belum ada */
function judulLap(j) {
  j = String(j || '').trim() || 'Sanghadana Masa Kathina';
  return /^laporan\b/i.test(j) ? j : 'Laporan ' + j;
}
function laporanHtml(k) {
  var b = S.bagi, q = qtyBagi(b), n = Number(b.bhante) || 0;
  var logo = S.logoData || new URL('../../kathina/logo-cetiya.png', location.href).href;
  var tahun = [k.be ? k.be + ' BE' : '', k.masehi || ''].filter(Boolean).join(' / ');
  var e = esc;
  var baris = function (ket, total, bagi, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + ket + '</td><td class="n">' + (total == null ? '' : total) + '</td><td class="n">' + (bagi == null ? '' : bagi) + '</td></tr>'; };
  var bagian = function (list, label) {
    return list.map(function (x, i) { return baris(persen(x.persen) + ' untuk ' + label[i], null, rp(x.nilai), 'sub'); }).join('');
  };
  var tabel =
    baris('Dana Jubah (' + (q.jubah || 0) + ' Paket)', rp(b.total.jubah), null, 'grup') + bagian(b.jubah, ['STI', 'Cetiya']) +
    baris('Dana Voucher 3in1 (' + (q.voucher || 0) + ' Paket)', rp(b.total.voucher), null, 'grup') +
      (b.porsi ? [['kesehatan', 'Kesehatan', 'STI'], ['kebersihan', 'Kebersihan', 'Cetiya'], ['penerangan', 'Penerangan', 'Cetiya']].map(function (x) {
        return baris('Voucher ' + x[1] + ' 100% ' + x[2] + ' <small>(' + (q.voucher || 0) + ' × ' + rp(b.porsi[x[0]]) + ')</small>', null, rp((q.voucher || 0) * b.porsi[x[0]]), 'sub');
      }).join('') : bagian(b.voucher, ['STI', 'Cetiya'])) +
    baris('Cattupacaya' + (b.cattLangsung ? ' <small>(Termasuk Dana Langsung Hari-H ' + rp(b.cattLangsung) + ')</small>' : ''), rp(b.total.catt), null, 'grup') +
    bagian(b.catt.slice(0, 2), ['STI', 'Cetiya']) +
    baris(persen(b.catt[2].persen) + ' untuk ' + (n || '…') + ' Bhikkhu Hadir' + (n ? ' <small>(' + rp(b.perBhante) + ' per Bhikkhu)</small>' : ''), null, rp(b.catt[2].nilai), 'sub') +
    baris('<b>Total Hasil Sanghadana</b>', '<b>' + rp(b.total.grand) + '</b>', '', 'akhir');
  var rekap = '<tr><td>STI (Sangha Theravada Indonesia)</td><td class="n">' + rp(b.rekap[0].nilai) + '</td></tr>' +
    '<tr><td>' + e(k.nama) + '</td><td class="n">' + rp(b.rekap[1].nilai) + '</td></tr>' +
    '<tr><td>Bhikkhu (' + (n || '…') + ' Bhikkhu)</td><td class="n">' + rp(b.rekap[2].nilai) + '</td></tr>' +
    '<tr class="akhir"><td><b>Total Dibagikan</b></td><td class="n"><b>' + rp(b.rekap[3].nilai) + '</b></td></tr>';
  var lampiran = function (judul, jenis, satuan) {
    var list = daftarDonatur(jenis), tot = 0, totN = 0;
    var isi = list.map(function (x, i) {
      tot += x.jumlah; totN += x.nominal;
      return '<tr><td class="c">' + (i + 1) + '</td><td>' + e(x.nama) + '</td><td class="n">' + (jenis === 'Cattupacaya' ? rp(x.nominal) : x.jumlah + ' Paket') + '</td></tr>';
    }).join('');
    return '<h3>' + judul + '</h3><table class="lamp"><thead><tr><th class="c" style="width:44px">No</th><th>Nama Donatur</th><th class="n" style="width:160px">' + satuan + '</th></tr></thead><tbody>' +
      (isi || '<tr><td colspan="3" class="c kosong">Belum Ada Data</td></tr>') + (list.length ? '<tr class="jml"><td></td><td>Total (' + list.length + ' Donatur)</td><td class="n">' + (jenis === 'Cattupacaya' ? rp(totN) : tot + ' Paket') + '</td></tr>' : '') + '</tbody></table>';
  };
  var kop = '<div class="kop"><img src="' + logo + '" alt=""><div><h1>' + e(k.nama) + '</h1>' +
    (k.alamat ? '<p>' + e(k.alamat) + '</p>' : '') +
    '<p>' + [k.telp ? 'Telp/HP ' + e(k.telp) : '', k.email ? 'Email ' + e(k.email) : ''].filter(Boolean).join(' &nbsp;·&nbsp; ') + '</p></div></div><div class="garis"></div>';
  var ttd = '<div class="ttd"><p>' + e(k.kota ? k.kota + ', ' : '') + tglPanjang(k.tanggal) + '</p><div class="ttd2">' +
    '<div><span>Ketua Panitia</span><b>' + (k.ketua ? e(k.ketua) : '(..............................)') + '</b></div>' +
    '<div><span>Yang Mengetahui</span><b>' + (k.mengetahui ? e(k.mengetahui) : '(..............................)') + '</b></div></div></div>';
  var cetak = new Date();
  return '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + e(judulLap(k.judul)) + (tahun ? ' ' + e(tahun) : '') + '</title><style>' +
    '@page{size:A4;margin:14mm 15mm 14mm}*{box-sizing:border-box}body{margin:0;background:#eceef2;font:12pt/1.35 "Times New Roman",Times,serif;color:#111}' +
    '.hal{width:210mm;min-height:297mm;margin:14px auto;background:#fff;padding:14mm 15mm;box-shadow:0 2px 12px rgba(0,0,0,.12)}' +
    '.kop{display:flex;align-items:center;gap:16px}.kop img{width:70px;height:auto}.kop h1{margin:0;font-size:20pt;color:#7a2e0e}.kop p{margin:1px 0 0;font-size:11pt;color:#333}' +
    '.garis{border-top:3px solid #7a2e0e;border-bottom:1px solid #7a2e0e;height:5px;margin:8px 0 14px}' +
    '.judul{text-align:center;margin-bottom:12px}.judul h2{margin:0;font-size:15pt}.judul p{margin:2px 0 0;font-size:12pt;color:#222}' +
    'table{width:100%;border-collapse:collapse}th,td{border:1px solid #8c8c8c;padding:4px 9px;vertical-align:middle}th{background:#cfe1f3;font-size:12pt;text-align:left}' +
    '.n{text-align:right;white-space:nowrap}.c{text-align:center}td small{color:#444;font-size:10pt}' +
    'tr.grup td{background:#fdf1d6;font-weight:bold}tr.sub td:first-child{padding-left:26px}tr.akhir td{background:#e3f1df;font-size:12.5pt}' +
    'h3{font-size:13pt;margin:14px 0 6px}' +
    '.rekap{margin-top:4px;width:70%}.lamp td,.lamp th{padding:3px 9px;font-size:12pt}.lamp tr.jml td{font-weight:bold;background:#f3f3f3}.lamp thead{display:table-header-group}.lamp tr{page-break-inside:avoid}.kosong{color:#777}' +
    '.ttd{margin-top:20px;text-align:right;page-break-inside:avoid}.ttd p{margin:0 0 6px}.ttd2{display:flex;justify-content:space-between;gap:30px;margin-top:6px}' +
    '.ttd2 div{flex:1;text-align:center}.ttd2 span{display:block;margin-bottom:56px}.ttd2 b{display:block}' +
    '.kaki{margin-top:12px;font-size:9.5pt;color:#777;text-align:center}' +
    '.bar{text-align:center;margin:14px}.bar button{background:#3d2b13;color:#fff;border:0;border-radius:10px;padding:11px 22px;font:bold 14px Arial,sans-serif;cursor:pointer}' +
    '@media print{body{background:#fff}.hal{margin:0;width:auto;min-height:0;padding:0;box-shadow:none}.hal+.hal{page-break-before:always}.bar{display:none}' +
    'th,tr.grup td,tr.akhir td,.lamp tr.jml td{-webkit-print-color-adjust:exact;print-color-adjust:exact}}' +
    '</style></head><body><div class="bar"><button>Simpan sebagai PDF / Cetak</button></div>' +
    // HALAMAN 1
    '<div class="hal">' + kop +
      '<div class="judul"><h2>' + e(judulLap(k.judul)) + '</h2><p>' + e(k.nama) + (tahun ? ' · Tahun ' + e(tahun) : '') + '</p>' +
      '<p>Dilaksanakan pada ' + tglPanjang(k.tanggal, true) + '</p></div>' +
      '<table><thead><tr><th>Keterangan</th><th class="n" style="width:160px">Total</th><th class="n" style="width:160px">Pembagian</th></tr></thead><tbody>' + tabel + '</tbody></table>' +
      '<h3>Rekap Penerimaan</h3><table class="rekap"><tbody>' + rekap + '</tbody></table>' + ttd +
      '<div class="kaki">Dicetak ' + tglPanjang(cetak.getFullYear() + '-' + (cetak.getMonth() + 1) + '-' + cetak.getDate()) + ' · Lampiran: Daftar Donatur (Halaman 2)</div>' +
    '</div>' +
    // HALAMAN 2 — LAMPIRAN
    '<div class="hal">' + kop +
      '<div class="judul"><h2>Lampiran · Daftar Donatur</h2><p>' + e(k.judul || 'Sanghadana Masa Kathina') + (tahun ? ' · Tahun ' + e(tahun) : '') + '</p></div>' +
      lampiran('Daftar Donatur Jubah', 'Jubah', 'Jumlah') +
      lampiran('Daftar Donatur Voucher 3in1', 'Voucher 3in1', 'Jumlah') +
      lampiran('Daftar Donatur Cattupacaya', 'Cattupacaya', 'Nominal') +
    '</div>' +
    '<script src="' + new URL('../cetak.js', location.href).href + '"></scr' + 'ipt></body></html>';
}

/* ---------- mode lihat / editor ---------- */
function terapkanMode() {
  var v = S.viewer;
  document.body.classList.toggle('lihat', v);
  $('lihatInfo').classList.toggle('hide', !v);
  $('badge').textContent = v ? 'Mode Lihat' : 'Super Admin';
  $('badge').classList.toggle('lihat', v);
  $('bJml').disabled = v;
  Array.prototype.forEach.call(document.querySelectorAll('#fKop input'), function (x) { x.disabled = v; });
  PORSI.forEach(function (x) { $(x[0]).disabled = v || !(S.bagi && S.bagi.porsi); });
  if (S.rekap) renderJual();
}
$('btnEditor').addEventListener('click', function () { var j = api('logout'); S.viewer = false; terapkanMode(); keluarLokal(); Sesi.keluar([TOKEN_KEY, NAMA_KEY], j); });

/* ---------- mulai ---------- */
if (S.token && apiSiap()) {
  tampil(false);
  api('cek').then(function (r) { S.viewer = !!r.viewer; terapkanMode(); if (r.nama) { Sesi.simpan(NAMA_KEY, r.nama); $('nama').textContent = r.nama; } muat(); }).catch(function () {});
} else tampil(true);
