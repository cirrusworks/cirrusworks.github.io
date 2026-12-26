/* =================================================================
   ✏️ PENGATURAN — tempel link /exec dari Apps Script "Tabungan Bersama"
   ================================================================= */
var API_URL = 'https://script.google.com/macros/s/AKfycbxIUSkhk94XdHD6KAnf54tD3bwDXRAE0T9etsKhzM1n0Sys4FLffxp-ghQraQfzRfuY/exec';   // contoh: 'https://script.google.com/macros/s/AKfy.../exec'
/* ================================================================= */

var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var TOKEN_KEY = 'cirrus_tabungan_token';
var S = { token: Sesi.ambil(TOKEN_KEY) || '', data: null };

function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function rp(n) { var v = Math.round(Number(n) || 0); return (v < 0 ? '−Rp' : 'Rp') + Math.abs(v).toLocaleString('id-ID'); }
function num(v) { return Number(String(v == null ? '' : v).replace(/\D/g, '')) || 0; }
function desimal(v) {   // terima "2,5" atau "2.5"
  var s = String(v == null ? '' : v).trim();
  if (s.indexOf(',') > -1) s = s.replace(/\./g, '').replace(',', '.');
  var n = parseFloat(s); return isNaN(n) ? 0 : n;
}
function ribu(n) { n = Math.round(Number(n) || 0); return n ? n.toLocaleString('id-ID') : ''; }
function fmt(n, d) { return (Number(n) || 0).toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: d }); }
function hariIni() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function tglDMY(s) { var p = String(s || '').split('-'); return p.length < 3 ? '-' : esc(p[2] + '/' + p[1] + '/' + p[0]); }
function tglPanjang(s) { var p = String(s || '').split('-'); if (p.length < 3) return '-'; return (+p[2]) + ' ' + BULAN[+p[1] - 1] + ' ' + esc(p[0]); }
function selisihHari(s) { var p = String(s).split('-'); if (p.length < 3) return null; var a = new Date(+p[0], +p[1] - 1, +p[2]), t = new Date(); t = new Date(t.getFullYear(), t.getMonth(), t.getDate()); return Math.round((a - t) / 86400000); }
function toast(m, err) { var t = document.createElement('div'); t.className = 'toast' + (err ? ' err' : ''); t.textContent = m; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200); }
function loading(on) { $('loading').classList.toggle('hide', !on); }
document.addEventListener('input', function (e) { if (e.target.classList && e.target.classList.contains('rp-in')) e.target.value = ribu(e.target.value.replace(/\D/g, '')); });

/* ---------- API ---------- */
function apiSiap() { return /^https:\/\/script\.google\.com\//.test(API_URL); }
function api(name, args) {
  if (!apiSiap()) return Promise.reject(new Error('Link API Tabungan belum diisi di kode halaman ini'));
  args = args || {};
  if (name !== 'login') args.token = S.token;
  loading(true);
  return fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ name: name, args: args }) })
    .then(function (r) { return r.json(); })
    .then(function (r) {
      loading(false);
      if (!r.ok) { if (r.error === 'SESI_HABIS') { keluarLokal(); Sesi.keluar([TOKEN_KEY]); throw new Error('Sesi habis, silakan login lagi'); } throw new Error(r.error || 'Gagal'); }
      return JSON.parse(r.data);
    }, function () { loading(false); throw new Error('Tidak bisa terhubung ke server. Cek internet.'); });
}
function muat() {
  return api('data').then(function (d) { S.data = d; render(); $('lastSync').textContent = 'Data: ' + d.waktu; if (S.tab === 'total' && !S.kurs) muatKurs(); })
    .catch(function (e) { toast(e.message, true); });
}
function simpan(name, args, pesan, btn) {
  if (btn) btn.disabled = true;
  return api(name, args).then(function () { toast(pesan); tutupPop(); return muat(); })
    .catch(function (e) { toast(e.message, true); throw e; })
    .then(function () { if (btn) btn.disabled = false; }, function () { if (btn) btn.disabled = false; return Promise.reject(); });
}

/* ---------- login ---------- */
function tampil(login) { $('login').classList.toggle('hide', !login); $('app').classList.toggle('hide', login); }
function keluarLokal() { S.token = ''; Sesi.hapus(TOKEN_KEY); tampil(true); }
$('fLogin').addEventListener('submit', function (e) {
  e.preventDefault();
  var b = $('lBtn'); b.disabled = true; b.textContent = 'Memeriksa…';
  api('login', { id: $('lId').value.trim(), password: $('lPw').value })
    .then(function (r) { S.token = r.token; Sesi.simpan(TOKEN_KEY, r.token); $('lPw').value = ''; tampil(false); muat(); })
    .catch(function (e) { toast(e.message, true); })
    .then(function () { b.disabled = false; b.textContent = 'Masuk'; });
});
$('btnLogout').addEventListener('click', function () { var j = api('logout'); keluarLokal(); Sesi.keluar([TOKEN_KEY], j); });
$('btnReload').addEventListener('click', function () { muat().then(function () { if (S.tab === 'total') muatKurs(); }); });
if (!apiSiap()) $('apiBelum').innerHTML = '<div class="alert">⚠️ Link API Tabungan belum diisi. Buka kode halaman ini, cari <b>API_URL</b>, lalu tempel link /exec dari Apps Script Tabungan Bersama.</div>';

/* ---------- tab ---------- */
function bukaTab(t) {
  t = t === 'ringkasan' || t === 'total' ? t : 'input';
  S.tab = t;
  if ((t === 'total' || (t === 'ringkasan' && !S.kurs)) && S.data) muatKurs();
  Array.prototype.forEach.call($('tabs').children, function (b) { b.classList.toggle('on', b.dataset.t === t); });
  document.querySelectorAll('[data-p]').forEach(function (p) { p.classList.toggle('hide', p.dataset.p !== t); });
}
$('tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; history.replaceState(null, '', '#' + b.dataset.t); bukaTab(b.dataset.t); });
bukaTab(location.hash.slice(1));

/* ---------- pilih nama (tombol Nicky / Jerri) ---------- */
document.addEventListener('click', function (e) {
  var b = e.target.closest('.nama button'); if (!b) return;
  Array.prototype.forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); });
  var f = b.closest('form.setor'); if (f) infoSetor(f);
});
function namaDipilih(el) { var b = el.querySelector('.nama button.on'); return b ? b.dataset.n : ''; }

/* ---------- 1 & 2: setoran BOX / BLU ---------- */
document.querySelectorAll('form.setor').forEach(function (f) {
  f.querySelector('.s-tgl').value = hariIni();
  f.querySelector('.chips').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    f.querySelector('.s-jml').value = ribu(b.dataset.v); infoSetor(f);
  });
  f.querySelector('.s-jml').addEventListener('input', function () { infoSetor(f); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = namaDipilih(f), jml = num(f.querySelector('.s-jml').value), ke = f.dataset.ke;
    if (!nama) return toast('Pilih nama: Nicky atau Jerri', true);
    if (!jml) return toast('Isi jumlah', true);
    simpan('setor', { ke: ke, tanggal: f.querySelector('.s-tgl').value, nama: nama, jumlah: jml }, rp(jml) + ' masuk ' + ke + ' (' + nama + ') ✓', f.querySelector('[type=submit]'))
      .then(function () { f.querySelector('.s-jml').value = ''; infoSetor(f); }, function () {});
  });
});
function infoSetor(f) {
  var nama = namaDipilih(f), jml = num(f.querySelector('.s-jml').value), el = f.querySelector('.s-info');
  if (!nama || !jml) { el.innerHTML = 'Pilih nama &amp; isi jumlah.'; return; }
  var per = S.data ? S.data.perHari : 50000;
  if (!S.data) { el.innerHTML = '+' + Math.floor(jml / per) + ' hari'; return; }
  // hitung tanggal baru dengan sisa setoran sebelumnya (kelipatan 50rb)
  var lama = S.data.setoran[nama] || 0, maju = Math.floor((lama + jml) / per) - Math.floor(lama / per);
  var p = String(S.data.sampai[nama] || '').split('-'), baru = '';
  if (p.length === 3) { var d = new Date(+p[0], +p[1] - 1, +p[2] + maju); baru = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
  el.innerHTML = 'Tabungan <b>' + esc(nama) + '</b> maju <b>+' + maju + ' hari</b>' + (baru ? ' → sampai <b>' + baru + '</b>' : '') +
    ((lama + jml) % per ? ' <span class="muted">(sisa ' + rp((lama + jml) % per) + ' terbawa)</span>' : '');
}

/* ---------- 3: valas ---------- */
$('fValas').addEventListener('submit', function (e) {
  e.preventDefault();
  var usd = desimal($('vUsd').value), jpy = num($('vJpy').value);
  if (!usd && !jpy) return toast('Isi jumlah USD atau JPY', true);
  simpan('valas', { usd: usd, jpy: jpy }, 'Valas ditambahkan ✓', this.querySelector('[type=submit]'))
    .then(function () { $('vUsd').value = ''; $('vJpy').value = ''; }, function () {});
});
$('vJpy').addEventListener('input', function () { this.value = ribu(this.value.replace(/\D/g, '')); });

/* ---------- 4: emas ---------- */
$('fEmas').addEventListener('submit', function (e) {
  e.preventDefault();
  var nama = namaDipilih($('eNama')), gram = desimal($('eGram').value);
  if (!nama) return toast('Pilih emas disimpan oleh siapa', true);
  if (!(gram > 0)) return toast('Isi berat emas (gram)', true);
  simpan('emas', { nama: nama, gram: gram }, fmt(gram, 3) + ' gr emas ditambahkan ke ' + nama + ' ✓', this.querySelector('[type=submit]'))
    .then(function () { $('eGram').value = ''; }, function () {});
});

/* ---------- 6: saldo awal ---------- */
$('aTgl').value = hariIni(); $('sTgl').value = hariIni();
$('fAwal').addEventListener('submit', function (e) {
  e.preventDefault();
  var ke = namaDipilih($('aKe')), jml = num($('aJml').value);
  if (!jml) return toast('Isi jumlah saldo awal', true);
  if (!confirm('Simpan saldo awal ' + rp(jml) + ' ke ' + ke + '?')) return;
  simpan('saldoAwal', { ke: ke, tanggal: $('aTgl').value, jumlah: jml }, 'Saldo awal ' + rp(jml) + ' masuk ' + ke + ' ✓', this.querySelector('[type=submit]'))
    .then(function () { $('aJml').value = ''; }, function () {});
});

/* ---------- 7: sinkron saldo BLU ---------- */
function infoSinkron() {
  var el = $('sInfo'), v = $('sSaldo').value.trim();
  if (!S.data || v === '') { el.innerHTML = 'Ketik saldo sesuai aplikasi blu. Selisihnya (bunga / potongan admin) dicatat otomatis.'; return; }
  var sel = num(v) - S.data.blu;
  el.innerHTML = sel === 0 ? 'Saldo sudah sama, tidak perlu disesuaikan.' :
    sel > 0 ? 'Akan dicatat penyesuaian <b>+' + rp(sel) + '</b> (bunga / penambahan).' :
    'Akan dicatat penyesuaian <b class="minus">−' + rp(-sel) + '</b> (potongan admin / pengurangan).';
}
$('sSaldo').addEventListener('input', infoSinkron);
$('fSinkron').addEventListener('submit', function (e) {
  e.preventDefault();
  if ($('sSaldo').value.trim() === '') return toast('Isi saldo BLU di bank', true);
  var saldo = num($('sSaldo').value), sel = saldo - S.data.blu;
  if (!sel) return toast('Saldo sudah sama dengan catatan', true);
  if (!confirm('Samakan saldo BLU menjadi ' + rp(saldo) + '?\nSelisih ' + (sel > 0 ? '+' : '−') + rp(Math.abs(sel)) + ' dicatat sebagai Penyesuaian.')) return;
  simpan('sesuaikan', { ke: 'BLU', saldo: saldo, tanggal: $('sTgl').value }, 'Saldo BLU disamakan: ' + rp(saldo) + ' ✓', this.querySelector('[type=submit]'))
    .then(function () { $('sSaldo').value = ''; infoSinkron(); }, function () {});
});

/* ---------- 8 & 9: pembelian / penjualan ---------- */
var SATUAN = { Emas: 'gr', USD: 'USD', JPY: 'JPY' };
function stokBJ(inst, pem) { var d = S.data; if (!d) return 0; return inst === 'Emas' ? d.emas[pem] || 0 : inst === 'USD' ? d.usd : d.jpy; }
function fmtQty(inst, q) { return inst === 'Emas' ? fmt(q, 3) + ' gr' : inst === 'USD' ? '$' + fmt(q, 2) : '¥' + fmt(q, 0); }
function infoBJ(f) {
  var inst = f.querySelector('.bj-inst').value, beli = f.dataset.jenis === 'Pembelian', lama = f.querySelector('.bj-lama').checked;
  var pem = namaDipilih(f.querySelector('.bj-pem')), dana = namaDipilih(f.querySelector('.bj-dana'));
  f.querySelector('.bj-unit').textContent = SATUAN[inst];
  f.querySelector('.bj-pem-w').style.visibility = inst === 'Emas' ? 'visible' : 'hidden';
  f.querySelector('.bj-dana-w .bj-dana').closest('label').style.opacity = lama ? '.35' : '1';
  var q = desimal(f.querySelector('.bj-jml').value), n = num(f.querySelector('.bj-rp').value), out = [];
  if (q && n) out.push('Harga: <b>' + rp(n / q) + '/' + SATUAN[inst] + '</b>');
  if (S.data && !lama) {
    if (beli) { var sal = dana === 'BOX' ? S.data.box : S.data.blu; out.push('Saldo ' + dana + ': ' + rp(sal) + (n > sal ? ' <b class="minus">— tidak cukup</b>' : '')); }
    else { var ada = stokBJ(inst, pem); out.push('Tersedia: ' + fmtQty(inst, ada) + (inst === 'Emas' ? ' (' + pem + ')' : '') + (q > ada ? ' <b class="minus">— tidak cukup</b>' : '')); }
  }
  if (lama) out.push('Hanya dicatat, saldo &amp; jumlah tidak berubah.');
  f.querySelector('.bj-info').innerHTML = out.join(' · ') || (beli ? 'Isi jumlah &amp; nominal yang dibayarkan.' : 'Isi jumlah &amp; nominal yang diterima.');
}
document.querySelectorAll('form.bj').forEach(function (f) {
  f.querySelector('.bj-tgl').value = hariIni();
  f.addEventListener('input', function () { infoBJ(f); });
  f.addEventListener('change', function () { infoBJ(f); });
  f.addEventListener('click', function (e) { if (e.target.closest('.nama button')) setTimeout(function () { infoBJ(f); }, 0); });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var jenis = f.dataset.jenis, inst = f.querySelector('.bj-inst').value, lama = f.querySelector('.bj-lama').checked;
    var q = desimal(f.querySelector('.bj-jml').value), n = num(f.querySelector('.bj-rp').value);
    var pem = namaDipilih(f.querySelector('.bj-pem')), dana = namaDipilih(f.querySelector('.bj-dana'));
    if (!(q > 0)) return toast('Isi jumlah ' + SATUAN[inst], true);
    if (!n) return toast('Isi nominal Rupiah', true);
    var teks = jenis + ' ' + fmtQty(inst, q) + (inst === 'Emas' ? ' (' + pem + ')' : '') + ' senilai ' + rp(n) +
      (lama ? '\n(catatan saja, saldo & jumlah tidak berubah)' : jenis === 'Pembelian' ? '\nSaldo ' + dana + ' dipotong ' + rp(n) + '.' : '\nSaldo ' + dana + ' bertambah ' + rp(n) + '.');
    if (!confirm('Simpan ' + teks)) return;
    simpan('beliJual', { jenis: jenis, tanggal: f.querySelector('.bj-tgl').value, instrumen: inst, pemilik: pem, jumlah: q, nilai: n, dana: dana, catatSaja: lama },
      jenis + ' ' + inst + ' tersimpan ✓', f.querySelector('[type=submit]'))
      .then(function () { f.querySelector('.bj-jml').value = ''; f.querySelector('.bj-rp').value = ''; f.querySelector('.bj-lama').checked = false; infoBJ(f); }, function () {});
  });
  infoBJ(f);
});

/* ---------- untung / rugi jika dijual hari ini ---------- */
function hargaKini(inst) { var k = S.kurs || {}; var x = inst === 'Emas' ? k.emas : inst === 'USD' ? k.usd : k.jpy; return x ? x.nilai : 0; }
function plHtml(inst) {
  var d = S.data; if (!d || !d.posisi) return '';
  var p = d.posisi[inst], h = hargaKini(inst);
  if (!p || !(p.qty > 0)) return '<span class="pl" style="color:var(--mute);font-weight:600">Belum ada data harga beli</span>';
  if (!h) return S.kursLoading ? '<span class="pl" style="color:var(--mute)"><span class="spin"></span> menghitung untung/rugi…</span>' : '';
  var kini = p.qty * h, sel = kini - p.modal, pct = p.modal ? sel / p.modal * 100 : 0, naik = sel >= 0;
  var punya = inst === 'Emas' ? d.emas.Nicky + d.emas.Jerri : inst === 'USD' ? d.usd : d.jpy;
  return '<span class="pl ' + (naik ? 'naik' : 'turun') + '">' + (naik ? '▲ +' : '▼ −') + rp(Math.abs(sel)).replace('−', '') + ' (' + (naik ? '+' : '−') + fmt(Math.abs(pct), 2) + '%) jika dijual hari ini' +
    '<small>Modal ' + rp(p.modal) + ' untuk ' + fmtQty(inst, p.qty) + ' · rata-rata ' + rp(p.modal / p.qty) + '/' + SATUAN[inst] +
    (Math.abs(punya - p.qty) > 0.0005 ? ' · dihitung dari ' + fmtQty(inst, p.qty) + ' yang tercatat harga belinya' : '') + '</small></span>';
}

/* ---------- 5: donasi ---------- */
$('dBulan').innerHTML = '<option value="">— Pilih bulan —</option>' + BULAN.map(function (b) { return '<option>' + b + '</option>'; }).join('');
(function () { var y = new Date().getFullYear(), o = ''; for (var t = y - 2; t <= y + 4; t++) o += '<option' + (t === y ? ' selected' : '') + '>' + t + '</option>'; $('dTahun').innerHTML = o; })();
$('dTgl').value = hariIni();
$('fDonasi').addEventListener('submit', function (e) {
  e.preventDefault();
  if (!$('dBulan').value) return toast('Pilih bulan', true);
  var nom = num($('dNom').value), ke = $('dKe').value.trim();
  if (!nom) { $('dNom').focus(); return toast('Isi nominal donasi', true); }
  if (!ke) { $('dKe').focus(); return toast('Isi donasi ke siapa / ke mana', true); }
  var bt = $('dBulan').value + ' ' + $('dTahun').value;
  simpan('donasi', { bulan: $('dBulan').value, tahun: Number($('dTahun').value), nominal: nom, ke: ke, keterangan: $('dKet').value.trim(), tanggal: $('dTgl').value },
    'Donasi ' + rp(nom) + ' ke ' + ke + ' tersimpan · sampai bulan ' + bt + ' ✓', this.querySelector('[type=submit]'))
    .then(function () { delete $('dBulan').dataset.diubah; $('dNom').value = ''; $('dKet').value = ''; $('dKe').value = ''; $('dTgl').value = hariIni(); }, function () {});
});
$('dKeChips').addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  $('dKe').value = b.dataset.ke; $('dKe').focus();
});
function renderDonasiKe(d) {
  var list = d.donasiKe || [];
  $('dlDonasiKe').innerHTML = list.map(function (k) { return '<option value="' + esc(k) + '">'; }).join('');
  $('dKeChips').innerHTML = list.slice(0, 8).map(function (k) { return '<button type="button" data-ke="' + esc(k) + '">' + esc(k) + '</button>'; }).join('');
  $('dKeChips').style.display = list.length ? '' : 'none';
}
/** "Donasi terakhir Rp xxx - Ke xxx - Keterangan: xxx" */
function donasiTerakhirTeks(d) {
  var t = d.donasiTerakhir;
  if (!t) return '';
  return 'Donasi terakhir ' + rp(t.nominal) + ' - Ke ' + (t.ke || '-') + ' - Keterangan: ' + (t.ket || '-');
}

/* ---------- bubble → popup ---------- */
var BUBBLE = [
  { f: 'fBox', ikon: '📦', judul: 'Uang di BOX', warna: 'var(--c)', ket: function (d) { return rp(d.box); } },
  { f: 'fBlu', ikon: '🏦', judul: 'Uang di BLU', warna: '#1b4fd6', ket: function (d) { return rp(d.blu); } },
  { f: 'fValas', ikon: '💱', judul: 'Valas', warna: 'var(--m)', ket: function (d) { return '$' + fmt(d.usd, 2) + ' · ¥' + fmt(d.jpy, 0); } },
  { f: 'fEmas', ikon: '🪙', judul: 'Emas', warna: 'var(--y)', ket: function (d) { return fmt(d.emas.Nicky + d.emas.Jerri, 3) + ' gr'; } },
  { f: 'fDonasi', ikon: '🤝', judul: 'Donasi Bersama', warna: 'var(--ok)', ket: function (d) { return donasiTeks(d); } },
  { f: 'fAwal', ikon: '🏁', judul: 'Saldo Awal', warna: '#e0b100', ket: function () { return 'input sekali di awal'; } },
  { f: 'fSinkron', ikon: '🔄', judul: 'Sinkron Saldo BLU', warna: '#6c8cff', ket: function (d) { return 'tercatat ' + rp(d.blu); } },
  { f: 'fBeli', ikon: '🛒', judul: 'Pembelian', warna: '#14915f', ket: function () { return 'emas / USD / JPY'; } },
  { f: 'fJual', ikon: '💸', judul: 'Penjualan', warna: '#d03050', ket: function () { return 'emas / USD / JPY'; } }
];
function renderBubble() {
  $('bubbles').innerHTML = BUBBLE.map(function (b, i) {
    return '<button type="button" class="bub" style="--a:' + b.warna + '" data-b="' + i + '"><span class="ic">' + b.ikon + '</span><b>' + b.judul + '</b><small>' + (S.data ? esc(b.ket(S.data)) : '…') + '</small></button>';
  }).join('');
}
$('bubbles').addEventListener('click', function (e) {
  var b = e.target.closest('.bub'); if (!b) return;
  var f = $(BUBBLE[+b.dataset.b].f);
  tutupPop();
  $('popIsi').appendChild(f);
  $('popOv').classList.remove('hide');
  if (f.classList.contains('setor')) infoSetor(f);
  var x = f.querySelector('input.big, select'); if (x && window.innerWidth > 620) setTimeout(function () { x.focus(); }, 60);
});
function tutupPop() {
  var f = $('popIsi').firstElementChild;
  if (f) $('gudang').appendChild(f);
  $('popOv').classList.add('hide');
}
$('popX').addEventListener('click', tutupPop);
$('popOv').addEventListener('mousedown', function (e) { if (e.target === this) tutupPop(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') tutupPop(); });
renderBubble();

/* ---------- CETAK PDF & KIRIM WA (TOTAL SEMENTARA) ---------- */
/* Nomor tujuan laporan tidak ditulis di kode karena file ini bisa dibaca siapa pun.
   Nomor diminta sekali, lalu diingat di perangkat ini saja. Tekan lama/klik kanan tombol untuk menggantinya. */
function nomorLaporan(ke, ganti) {
  var kunci = 'tabungan_wa_' + ke, no = '';
  try { no = localStorage.getItem(kunci) || ''; } catch (e) {}
  if (no && !ganti) return no;
  no = String(prompt('Nomor WhatsApp ' + ke + ' (contoh 0812xxxxxxx):', no) || '').replace(/\D/g, '');
  no = no.replace(/^0/, '62').replace(/^8/, '628');
  if (!/^628\d{7,11}$/.test(no)) { if (no) toast('Nomor WhatsApp tidak sah, contoh 0812xxxxxxx', true); return ''; }
  try { localStorage.setItem(kunci, no); } catch (e) {}
  return no;
}
function laporan() {
  var d = S.data, k = S.kurs || {};
  var hg = k.emas ? k.emas.nilai : 0, ku = k.usd ? k.usd.nilai : 0, kj = k.jpy ? k.jpy.nilai : 0;
  var r = {
    d: d, k: k, box: d.box, blu: d.blu, uang: d.box + d.blu,
    gN: d.emas.Nicky, gJ: d.emas.Jerri, gT: d.emas.Nicky + d.emas.Jerri,
    rpN: d.emas.Nicky * hg, rpJ: d.emas.Jerri * hg, rpEmas: (d.emas.Nicky + d.emas.Jerri) * hg,
    usd: d.usd, jpy: d.jpy, rpUsd: d.usd * ku, rpJpy: d.jpy * kj, hg: hg, ku: ku, kj: kj
  };
  r.total = r.uang + r.rpEmas + r.rpUsd + r.rpJpy;
  var n = new Date();
  r.tglPanjang = HARI[n.getDay()] + ', ' + n.getDate() + ' ' + BULAN[n.getMonth()] + ' ' + n.getFullYear();
  r.jam = ('0' + n.getHours()).slice(-2) + '.' + ('0' + n.getMinutes()).slice(-2) + ' WIB';
  r.lengkap = !!(k.emas || !r.gT) && !!(k.usd || !r.usd) && !!(k.jpy || !r.jpy);
  return r;
}
function cekSiapLaporan() {
  if (!S.data) { toast('Data belum dimuat', true); return false; }
  if (S.kursLoading) { toast('Tunggu sebentar, harga emas & kurs sedang diambil…', true); return false; }
  return true;
}
document.querySelectorAll('[data-wa]').forEach(function (btn) { btn.addEventListener('click', function () { kirimWaLaporan(btn.dataset.wa); }); 
  btn.addEventListener('contextmenu', function (e) { e.preventDefault(); nomorLaporan(btn.dataset.wa, true); });
});
function kirimWaLaporan(ke) {
  if (!cekSiapLaporan()) return;
  var nomor = nomorLaporan(ke); if (!nomor) return;
  // tanpa emoji: sebagian aplikasi WhatsApp menampilkannya sebagai "??"
  var r = laporan(), d = r.d, gr = function (g) { return fmt(g, 3) + ' gr'; }, garis = '------------------------------';
  var plTeks = function (inst) {
    var p = d.posisi && d.posisi[inst], h = hargaKini(inst);
    if (!p || !(p.qty > 0) || !h) return '';
    var sel = p.qty * h - p.modal;
    return '\n   ' + (sel >= 0 ? 'Untung +' : 'Rugi -') + rp(Math.abs(sel)) + ' jika dijual hari ini';
  };
  var t = '*TABUNGAN BERSAMA 50K/DAY*\n' +
    '_Nicky & Jerri - ' + r.tglPanjang + '_\n' + garis + '\n\n' +
    '*UANG*\n' +
    '- BOX : ' + rp(r.box) + '\n' +
    '- BLU : ' + rp(r.blu) + '\n' +
    '- *BOX + BLU = ' + rp(r.uang) + '*\n\n' +
    '*EMAS FISIK*\n' +
    '- Emas di Nicky = ' + gr(r.gN) + '\n' +
    '- Emas di Jerri = ' + gr(r.gJ) + '\n' +
    '- *Total Emas = ' + gr(r.gT) + '*' + (r.hg ? '\n   (+/- ' + rp(r.rpEmas) + ')' : '') + plTeks('Emas') + '\n\n' +
    '*VALAS*\n' +
    '- USD = $' + fmt(r.usd, 2) + (r.ku ? ' (+/- ' + rp(r.rpUsd) + ')' : '') + plTeks('USD') + '\n' +
    '- JPY = ' + fmt(r.jpy, 0) + ' yen' + (r.kj ? ' (+/- ' + rp(r.rpJpy) + ')' : '') + plTeks('JPY') + '\n\n' +
    '*PROGRES*\n' +
    '- Tabungan Nicky sampai tgl *' + tglDMY(d.sampai.Nicky) + '*\n' +
    '- Tabungan Jerri sampai tgl *' + tglDMY(d.sampai.Jerri) + '*\n' +
    '- Donasi 100k/bulan sampai *' + (d.donasi ? 'bulan ' + d.donasi + (d.donasiTahun ? ' tahun ' + d.donasiTahun : '') : '-') + '*\n\n' +
    garis + '\n' +
    '*PEROLEHAN SEMENTARA TABUNGAN*\n' +
    '*+/- ' + rp(r.total) + '*\n' +
    garis + '\n' +
    '_Harga emas ' + (r.hg ? rp(r.hg) + '/gr' : '-') + ' | 1 USD = ' + (r.ku ? 'Rp' + fmt(r.ku, 2) : '-') + ' | 1 JPY = ' + (r.kj ? 'Rp' + fmt(r.kj, 2) : '-') + '_' +
    (r.lengkap ? '' : '\n_Catatan: sebagian harga belum tersedia, total belum lengkap._');
  var w = window.open('https://wa.me/' + nomor + '?text=' + encodeURIComponent(t), '_blank');
  if (w) w.opener = null; else toast('Jendela WhatsApp diblokir, tekan tombolnya sekali lagi', true);
}

function pieSvg(bagian) {
  var tot = bagian.reduce(function (a, b) { return a + b.v; }, 0);
  if (!tot) return '';
  var cx = 110, cy = 110, R = 100, r0 = 58, a0 = -Math.PI / 2, out = '';
  var titik = function (a, rr) { return (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2); };
  bagian.forEach(function (b) {
    var frac = b.v / tot;
    if (frac >= 0.9999) { out += '<circle cx="110" cy="110" r="' + ((R + r0) / 2) + '" fill="none" stroke="' + b.c + '" stroke-width="' + (R - r0) + '"/>'; return; }
    var a1 = a0 + frac * 2 * Math.PI, big = frac > 0.5 ? 1 : 0;
    out += '<path d="M ' + titik(a0, R) + ' A ' + R + ' ' + R + ' 0 ' + big + ' 1 ' + titik(a1, R) + ' L ' + titik(a1, r0) + ' A ' + r0 + ' ' + r0 + ' 0 ' + big + ' 0 ' + titik(a0, r0) + ' Z" fill="' + b.c + '" stroke="#fff" stroke-width="2"/>';
    a0 = a1;
  });
  return '<svg viewBox="0 0 220 220" width="220" height="220">' + out +
    '<text x="110" y="104" text-anchor="middle" font-size="11" fill="#8a90a6" font-weight="700">TOTAL</text>' +
    '<text x="110" y="124" text-anchor="middle" font-size="13" fill="#151827" font-weight="800">' + rpPendek(tot) + '</text></svg>';
}
function rpPendek(n) { return n >= 1e9 ? 'Rp' + fmt(n / 1e9, 2) + ' M' : n >= 1e6 ? 'Rp' + fmt(n / 1e6, 2) + ' jt' : rp(n); }

$('btnPdf').addEventListener('click', function () {
  if (!cekSiapLaporan()) return;
  var r = laporan(), d = r.d, k = r.k;
  var logo = new URL('../../logo-works.png', location.href).href;
  var bagian = [
    { n: 'Uang di BOX', v: r.box, c: '#04d2e6' }, { n: 'Uang di BLU', v: r.blu, c: '#1b4fd6' },
    { n: 'Emas Fisik', v: r.rpEmas, c: '#e0b100' }, { n: 'Valas USD', v: r.rpUsd, c: '#ff0e82' }, { n: 'Valas JPY', v: r.rpJpy, c: '#e60012' }
  ].filter(function (b) { return b.v > 0; });
  var legenda = bagian.map(function (b) {
    return '<tr><td><i style="background:' + b.c + '"></i>' + b.n + '</td><td class="r">' + rp(b.v) + '</td><td class="r b">' + fmt(b.v / r.total * 100, 1) + '%</td></tr>';
  }).join('');
  var baris = function (a, b, c, cls) { return '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + a + '</td><td class="r">' + b + '</td><td class="r">' + c + '</td></tr>'; };
  var html = '<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Laporan Tabungan Bersama - ' + r.tglPanjang + '</title><style>' +
    '*{box-sizing:border-box}body{margin:0;background:#eef0f5;font:13px/1.5 Arial,Helvetica,sans-serif;color:#151827}' +
    '.page{max-width:800px;margin:20px auto;background:#fff;padding:34px 40px 30px;position:relative}' +
    '.cmyk{height:6px;background:linear-gradient(90deg,#04d2e6 0 25%,#ff0e82 25% 50%,#ffcc00 50% 75%,#151827 75%);margin:-34px -40px 26px}' +
    '.top{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}.top img{height:46px}' +
    '.judul{text-align:right}.judul h1{margin:0;font-size:21px;letter-spacing:.02em}.judul p{margin:3px 0 0;color:#4a5068}' +
    '.per{margin:22px 0 18px;padding:14px 18px;background:#151827;color:#fff;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}' +
    '.per small{display:block;color:#aeb3c5;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.per b{font-size:26px;color:#ffcc00}' +
    'h2{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#4a5068;margin:22px 0 8px;border-bottom:2px solid #151827;padding-bottom:5px}' +
    'table{width:100%;border-collapse:collapse}td,th{padding:8px 8px;border-bottom:1px solid #e4e7ef;vertical-align:middle}th{text-align:left;font-size:11px;color:#8a90a6;text-transform:uppercase;letter-spacing:.05em}' +
    '.r{text-align:right;white-space:nowrap}.b{font-weight:700}tr.sub td{font-weight:800;background:#f4f5f9}tr.ind td:first-child{padding-left:22px;color:#4a5068}' +
    '.grafik{display:flex;align-items:center;gap:26px;flex-wrap:wrap}.grafik table{flex:1;min-width:260px}.grafik i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:8px;vertical-align:-1px}' +
    '.prog{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.prog div{background:#f4f5f9;border-radius:10px;padding:10px 12px}.prog small{display:block;color:#8a90a6;font-size:11px;font-weight:700}.prog b{font-size:15px}' +
    '.foot{margin-top:22px;padding-top:12px;border-top:1px dashed #c9cdd8;color:#8a90a6;font-size:11px;line-height:1.6}' +
    '.bar{max-width:800px;margin:16px auto 0;text-align:center}.bar button{background:#ff0e82;color:#fff;border:0;border-radius:10px;padding:12px 22px;font-weight:700;font-size:15px;cursor:pointer}' +
    '@media print{body{background:#fff}.page{margin:0;max-width:none;padding:22px 26px}.cmyk{margin:-22px -26px 20px}.bar{display:none}.per,.prog div,tr.sub td,.cmyk,.grafik i{-webkit-print-color-adjust:exact;print-color-adjust:exact}}' +
    '@media(max-width:600px){.page{padding:24px 18px}.cmyk{margin:-24px -18px 20px}.top{flex-direction:column}.judul{text-align:left}.prog{grid-template-columns:1fr}}' +
    '</style></head><body>' +
    '<div class="bar"><button>Simpan sebagai PDF / Cetak</button></div>' +
    '<div class="page"><div class="cmyk"></div>' +
    '<div class="top"><img src="' + logo + '" alt="Cirrus"><div class="judul"><h1>LAPORAN TABUNGAN BERSAMA</h1><p><b>50k/day · Nicky &amp; Jerri</b><br>Per ' + r.tglPanjang + ' · ' + r.jam + '</p></div></div>' +
    '<div class="per"><div><small>Perolehan sementara tabungan</small><b>± ' + rp(r.total) + '</b></div><div style="text-align:right;font-size:12px;color:#c3c7d6">Uang + emas + valas<br>dikonversi ke Rupiah</div></div>' +
    '<h2>Rincian per instrumen</h2><table><thead><tr><th>Instrumen</th><th class="r">Jumlah</th><th class="r">Nilai (Rp)</th></tr></thead><tbody>' +
      baris('Uang tunai &amp; rekening', '', rp(r.uang), 'sub') +
      baris('Uang di BOX', '', rp(r.box), 'ind') + baris('Uang di BLU', '', rp(r.blu), 'ind') +
      baris('Emas fisik', fmt(r.gT, 3) + ' gr', r.hg ? rp(r.rpEmas) : '-', 'sub') +
      baris('Emas di Nicky', fmt(r.gN, 3) + ' gr', r.hg ? rp(r.rpN) : '-', 'ind') + baris('Emas di Jerri', fmt(r.gJ, 3) + ' gr', r.hg ? rp(r.rpJ) : '-', 'ind') +
      baris('Valas', '', rp(r.rpUsd + r.rpJpy), 'sub') +
      baris('USD', '$' + fmt(r.usd, 2), r.ku ? rp(r.rpUsd) : '-', 'ind') + baris('JPY', '¥' + fmt(r.jpy, 0), r.kj ? rp(r.rpJpy) : '-', 'ind') +
      '<tr><td style="font-weight:800;font-size:15px;border-top:2px solid #151827">TOTAL PEROLEHAN SEMENTARA</td><td style="border-top:2px solid #151827"></td><td class="r" style="font-weight:800;font-size:15px;border-top:2px solid #151827">' + rp(r.total) + '</td></tr>' +
    '</tbody></table>' +
    '<h2>Pembagian per instrumen</h2><div class="grafik">' + pieSvg(bagian) + '<table><tbody>' + legenda + '</tbody></table></div>' +
    '<h2>Progres</h2><div class="prog">' +
      '<div><small>Tabungan Nicky sampai</small><b>' + tglDMY(d.sampai.Nicky) + '</b></div>' +
      '<div><small>Tabungan Jerri sampai</small><b>' + tglDMY(d.sampai.Jerri) + '</b></div>' +
      '<div><small>Donasi 100k/bulan sampai</small><b>' + esc(donasiTeks(d)) + '</b></div></div>' +
    '<div class="foot">Harga emas: ' + (k.emas ? rp(k.emas.nilai) + '/gram (' + esc(k.emas.sumber) + (k.emas.waktu ? ', ' + esc(k.emas.waktu) : '') + ')' : 'belum tersedia') +
      ' · Kurs: 1 USD = ' + (k.usd ? 'Rp' + fmt(k.usd.nilai, 2) : '-') + ', 1 JPY = ' + (k.jpy ? 'Rp' + fmt(k.jpy.nilai, 2) : '-') + ' (Google Finance).<br>' +
      'Nilai emas &amp; valas adalah perkiraan berdasarkan harga pasar saat laporan dibuat.' + (r.lengkap ? '' : ' <b>Sebagian harga belum tersedia sehingga total belum lengkap.</b>') +
      '<br>Dokumen dibuat otomatis dari sistem Tabungan Bersama · Cirrus Works.</div>' +
    '</div><script src="' + new URL('../cetak.js', location.href).href + '"></scr' + 'ipt></body></html>';
  var url = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  var w = window.open(url, '_blank');
  if (!w) { location.href = url; return; }
  setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
});

/* ---------- tampilkan data ---------- */
function kartuSampai(nama, cls) {
  var d = S.data, s = d.sampai[nama], h = selisihHari(s);
  var ket = h === null ? 'Belum ada data' : h > 0 ? '✓ Tabungan anda sudah sampai ' + h + ' hari lagi' : h === 0 ? 'Tabungan anda pas sampai hari ini' : '⚠ Anda sudah terlambat ' + (-h) + ' hari menabung';
  return '<div class="sp ' + cls + '"><span class="lock">🔒 otomatis</span><small>Tabungan ' + nama + ' sudah sampai tanggal</small><b>' + tglDMY(s) + '</b><span>' + ket + '</span></div>';
}
function st(label, val, ket, warna, big) {
  return '<div class="st' + (big ? ' big' : '') + '" style="--a:' + (warna || 'var(--c)') + '"><small>' + label + '</small><b>' + val + '</b>' + (ket ? (/^<span class="pl/.test(ket) ? ket : '<em>' + ket + '</em>') : '') + '</div>';
}
function donasiTeks(d) { return d.donasi ? d.donasi + (d.donasiTahun ? ' ' + d.donasiTahun : '') : '-'; }
function render() {
  var d = S.data;
  renderBubble();
  $('sampai').innerHTML = kartuSampai('Nicky', 'n') + kartuSampai('Jerri', 'j') +
    '<div class="sp d"><span class="lock">🔒 otomatis</span><small>Donasi Bersama sudah sampai bulan</small><b>' + esc(donasiTeks(d)) + '</b>' +
    (d.donasiTerakhir ? '<span class="fn">' + esc(donasiTerakhirTeks(d)) + (d.donasiTerakhir.tanggal ? ' · ' + tglDMY(d.donasiTerakhir.tanggal) : '') + '</span>' : '') + '</div>';
  renderDonasiKe(d);
  $('nowValas').textContent = '$' + fmt(d.usd, 2) + ' · ¥' + fmt(d.jpy, 0);
  $('nowEmas').textContent = fmt(d.emas.Nicky + d.emas.Jerri, 3) + ' gr (Nicky ' + fmt(d.emas.Nicky, 3) + ' · Jerri ' + fmt(d.emas.Jerri, 3) + ')';
  $('nowDonasi').textContent = donasiTeks(d) + (d.donasiTerakhir ? ' · terakhir ' + rp(d.donasiTerakhir.nominal) + ' ke ' + d.donasiTerakhir.ke : '');
  $('nowBlu').textContent = rp(d.blu); infoSinkron();
  if (d.donasi && !$('dBulan').dataset.diubah) {
    $('dBulan').value = d.donasi;
    if (d.donasiTahun) { if (![].some.call($('dTahun').options, function (o) { return o.value == d.donasiTahun; })) $('dTahun').add(new Option(d.donasiTahun)); $('dTahun').value = d.donasiTahun; }
  }
  document.querySelectorAll('form.setor').forEach(infoSetor);

  $('rUang').innerHTML =
    st('Total Uang di BOX', rp(d.box), 'Nicky ' + rp(d.per.Nicky.box) + ' · Jerri ' + rp(d.per.Jerri.box) + (d.per.lain && d.per.lain.box ? ' · Saldo awal/penyesuaian ' + rp(d.per.lain.box) : ''), 'var(--c)') +
    st('Total Uang di BLU', rp(d.blu), 'Nicky ' + rp(d.per.Nicky.blu) + ' · Jerri ' + rp(d.per.Jerri.blu) + (d.per.lain && d.per.lain.blu ? ' · Saldo awal/bunga/admin ' + rp(d.per.lain.blu) : ''), '#1b4fd6') +
    st('TOTAL UANG (BOX + BLU)', rp(d.box + d.blu), '', '', true);
  $('rTab').innerHTML =
    st('Tabungan Nicky sampai', tglPanjang(d.sampai.Nicky), 'Total setoran ' + rp(d.setoran.Nicky), 'var(--c)') +
    st('Tabungan Jerri sampai', tglPanjang(d.sampai.Jerri), 'Total setoran ' + rp(d.setoran.Jerri), 'var(--m)');
  $('rLain').innerHTML =
    st('Emas di Nicky', fmt(d.emas.Nicky, 3) + ' gr', '', 'var(--y)') +
    st('Emas di Jerri', fmt(d.emas.Jerri, 3) + ' gr', '', 'var(--y)') +
    st('Total Emas Fisik', fmt(d.emas.Nicky + d.emas.Jerri, 3) + ' gr', plHtml('Emas'), 'var(--gold)') +
    st('Valas USD', '$' + fmt(d.usd, 2), plHtml('USD'), 'var(--m)') +
    st('Valas JPY', '¥' + fmt(d.jpy, 0), plHtml('JPY'), 'var(--m)') +
    st('Donasi Bersama sudah sampai bulan', esc(donasiTeks(d)), esc(donasiTerakhirTeks(d)), 'var(--ok)');
  $('rTrans').innerHTML = d.transaksi.length ? d.transaksi.slice(0, 10).map(function (t, i) {
    return '<tr><td>' + tglDMY(t.tanggal) + '</td><td><span class="pill ' + esc(t.ke) + '">' + esc(t.ke) + '</span></td><td><span class="pill ' + esc(String(t.nama).replace(/\s+/g, '-')) + '">' + esc(t.nama) + '</span></td>' +
      '<td class="n' + (t.jumlah < 0 ? ' minus' : '') + '">' + (t.jumlah < 0 ? '−' + rp(-t.jumlah) : rp(t.jumlah)) + '</td><td class="n muted">' + (d.sampai[t.nama] !== undefined ? (t.jumlah / d.perHari).toLocaleString('id-ID', { maximumFractionDigits: 1 }) : '-') + '</td>' +
      '<td style="text-align:right"><button class="hapus" data-hs="' + i + '">🗑 Hapus</button></td></tr>';
  }).join('') : '<tr><td colspan="6" class="empty">Belum ada setoran.</td></tr>';
  $('rRiw').innerHTML = d.riwayat.length ? d.riwayat.slice(0, 10).map(function (r, i) {
    var jml = r.satuan === 'Rp' ? (r.jumlah < 0 ? '−' + rp(-r.jumlah) : rp(r.jumlah)) : r.jumlah === '' ? '' : fmt(r.jumlah, 3) + ' ' + esc(r.satuan);
    return '<tr><td style="white-space:nowrap">' + esc(r.waktu) + '</td><td>' + esc(r.jenis) + '</td><td>' + esc(r.nama || '-') + '</td><td class="n">' + jml + '</td><td class="muted">' + esc(r.ket) + '</td>' +
      '<td style="text-align:right"><button class="hapus" data-hr="' + i + '">🗑 Hapus</button></td></tr>';
  }).join('') : '<tr><td colspan="6" class="empty">Belum ada riwayat.</td></tr>';
  $('rInst').innerHTML = d.instrumen && d.instrumen.length ? d.instrumen.slice(0, 10).map(function (t, i) {
    return '<tr><td>' + tglDMY(t.tanggal) + '</td><td><span class="pill" style="background:' + (t.jenis === 'Pembelian' ? 'var(--okbg);color:var(--ok)' : 'var(--badbg);color:var(--bad)') + '">' + esc(t.jenis) + '</span></td>' +
      '<td>' + esc(t.instrumen) + (t.pemilik && t.pemilik !== '-' ? ' <span class="muted">(' + esc(t.pemilik) + ')</span>' : '') + '</td>' +
      '<td class="n">' + fmtQty(t.instrumen, t.jumlah) + '</td><td class="n">' + rp(t.nilai) + '</td><td class="n muted">' + rp(t.nilai / t.jumlah) + '</td>' +
      '<td>' + (t.dana === '-' ? '<span class="muted">catatan</span>' : esc(t.dana)) + '</td>' +
      '<td style="text-align:right"><button class="hapus" data-hi="' + i + '">🗑 Hapus</button></td></tr>';
  }).join('') : '<tr><td colspan="8" class="empty">Belum ada pembelian / penjualan.</td></tr>';
  if (S.tab === 'total') renderTotal();
}
$('dBulan').addEventListener('change', function () { this.dataset.diubah = '1'; });

/* ---------- hapus setoran / riwayat ---------- */
function d0(nama) { return S.data && S.data.sampai[nama] !== undefined; }
$('rTrans').addEventListener('click', function (e) {
  var b = e.target.closest('[data-hs]'); if (!b) return;
  var t = S.data.transaksi[+b.dataset.hs];
  var orang = d0(t.nama);
  if (!confirm('Hapus ' + (orang ? 'setoran ' : '') + t.nama + ' ' + rp(t.jumlah) + ' di ' + t.ke + ' (' + tglDMY(t.tanggal) + ')?\nData juga terhapus dari Google Sheet' + (orang ? ' dan tanggal tabungan ' + t.nama + ' ikut mundur.' : '.'))) return;
  b.disabled = true;
  api('hapusSetor', { ke: t.ke, baris: t.baris, id: t.id, tanggal: t.tanggal, nama: t.nama, jumlah: t.jumlah })
    .then(function () { toast('Setoran dihapus ✓'); return muat(); })
    .catch(function (e) { toast(e.message, true); b.disabled = false; });
});
$('rRiw').addEventListener('click', function (e) {
  var b = e.target.closest('[data-hr]'); if (!b) return;
  var r = S.data.riwayat[+b.dataset.hr];
  var efek = /^(Pembelian|Penjualan) /.test(r.jenis) ? 'Transaksinya dibatalkan: jumlah instrumen & saldo dana dikembalikan.' : /^(Setor|Saldo Awal|Penyesuaian)/.test(r.jenis) ? 'Barisnya di tab ' + (/BOX$/.test(r.jenis) ? 'UANG DI BOX' : 'UANG TF KE BLU') + ' juga ikut terhapus.' : /Emas|Valas/.test(r.jenis) ? 'Total ' + (/Emas/.test(r.jenis) ? 'emas' : r.satuan) + ' akan dikurangi kembali.' : 'Bulan donasi tidak berubah.';
  if (!confirm('Hapus riwayat "' + r.jenis + '" (' + r.waktu + ')?\n' + efek)) return;
  b.disabled = true;
  api('hapusRiwayat', { baris: r.baris, waktu: r.waktu, jenis: r.jenis, id: r.id })
    .then(function (x) { toast(x.ket || 'Riwayat dihapus ✓'); return muat(); })
    .catch(function (e) { toast(e.message, true); b.disabled = false; });
});

$('rInst').addEventListener('click', function (e) {
  var b = e.target.closest('[data-hi]'); if (!b) return;
  var t = S.data.instrumen[+b.dataset.hi];
  if (!confirm('Hapus ' + t.jenis + ' ' + fmtQty(t.instrumen, t.jumlah) + ' (' + tglDMY(t.tanggal) + ')?' +
    (t.dana !== '-' && t.id ? '\nJumlah ' + t.instrumen + ' & saldo ' + t.dana + ' akan dikembalikan seperti sebelum transaksi.' : '\nHanya catatannya yang dihapus.'))) return;
  b.disabled = true;
  api('hapusInstrumen', { id: t.id, baris: t.baris, tanggal: t.tanggal, jenis: t.jenis, instrumen: t.instrumen, jumlah: t.jumlah })
    .then(function (x) { toast(x.ket || 'Dihapus ✓'); return muat(); })
    .catch(function (e) { toast(e.message, true); b.disabled = false; });
});

/* ---------- TOTAL SEMENTARA ---------- */
var HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
S.kurs = null; S.kursLoading = false;
function muatKurs() {
  if (S.kursLoading) return;
  S.kursLoading = true; renderTotal(); if (S.data) render();
  api('kurs').then(function (k) { S.kurs = k; }).catch(function (e) { toast('Harga emas/kurs: ' + e.message, true); })
    .then(function () { S.kursLoading = false; renderTotal(); if (S.data) render(); });
}
function renderTotal() {
  var d = S.data; if (!d) return;
  var k = S.kurs || {}, ld = S.kursLoading, tunggu = '<span class="spin"></span> mengambil data terbaru…';
  var gram = d.emas.Nicky + d.emas.Jerri, uang = d.box + d.blu;
  var rpEmas = k.emas ? gram * k.emas.nilai : null, rpUsd = k.usd ? d.usd * k.usd.nilai : null, rpJpy = k.jpy ? d.jpy * k.jpy.nilai : null;
  var sumberFn = function (x) { return x ? ' · sumber <b>' + esc(x.sumber) + '</b>' + (x.waktu ? ' · ' + esc(x.waktu) : '') : ''; };
  $('tUang').textContent = rp(uang);
  $('tEmasPL').innerHTML = plHtml('Emas'); $('tUsdPL').innerHTML = plHtml('USD'); $('tJpyPL').innerHTML = plHtml('JPY');
  $('tUangFn').innerHTML = 'BOX ' + rp(d.box) + ' + BLU ' + rp(d.blu);
  $('tEmas').textContent = fmt(gram, 3) + ' gr';
  $('tEmasRp').innerHTML = rpEmas !== null ? '≈ ' + rp(rpEmas) : ld ? tunggu : '<span style="color:var(--bad)">harga emas belum tersedia</span>';
  $('tEmasFn').innerHTML = k.emas ? '¹ Harga emas <b>' + rp(k.emas.nilai) + '/gram</b>' + sumberFn(k.emas) : ld ? '' : '¹ Harga emas belum tersedia dari Google Finance. Coba Muat ulang beberapa saat lagi, atau isi "Harga emas MANUAL" di tab RINGKASAN TABUNGAN.';
  $('tUsd').textContent = '$' + fmt(d.usd, 2);
  $('tUsdRp').innerHTML = rpUsd !== null ? '≈ ' + rp(rpUsd) : ld ? tunggu : '<span style="color:var(--bad)">kurs belum tersedia</span>';
  $('tUsdFn').innerHTML = k.usd ? '² Kurs 1 USD = <b>Rp' + fmt(k.usd.nilai, 2) + '</b>' + sumberFn(k.usd) : '';
  $('tJpy').textContent = '¥' + fmt(d.jpy, 0);
  $('tJpyRp').innerHTML = rpJpy !== null ? '≈ ' + rp(rpJpy) : ld ? tunggu : '<span style="color:var(--bad)">kurs belum tersedia</span>';
  $('tJpyFn').innerHTML = k.jpy ? '³ Kurs 1 JPY = <b>Rp' + fmt(k.jpy.nilai, 2) + '</b>' + sumberFn(k.jpy) : '';
  var n = new Date();
  $('tTanggal').textContent = 'per-tanggal ' + HARI[n.getDay()] + ', ' + ('0' + n.getDate()).slice(-2) + '/' + ('0' + (n.getMonth() + 1)).slice(-2) + '/' + n.getFullYear();
  var kurang = [];
  if (rpEmas === null && gram) kurang.push('emas'); if (rpUsd === null && d.usd) kurang.push('USD'); if (rpJpy === null && d.jpy) kurang.push('JPY');
  var total = uang + (rpEmas || 0) + (rpUsd || 0) + (rpJpy || 0);
  $('tTotal').innerHTML = ld && !S.kurs ? '<span class="spin" style="width:30px;height:30px;border-width:4px"></span>' : 'Rp. ' + Math.round(total).toLocaleString('id-ID');
  $('tRinci').innerHTML = '<span>Uang ' + rp(uang) + '</span>' + (rpEmas !== null ? '<span>Emas ' + rp(rpEmas) + '</span>' : '') +
    (rpUsd !== null ? '<span>USD ' + rp(rpUsd) + '</span>' : '') + (rpJpy !== null ? '<span>JPY ' + rp(rpJpy) + '</span>' : '') +
    (kurang.length && !ld ? '<span style="background:#d03050">Belum termasuk: ' + kurang.join(', ') + '</span>' : '');
}
$('dTahun').addEventListener('change', function () { $('dBulan').dataset.diubah = '1'; });

/* ---------- mulai ---------- */
if (S.token && apiSiap()) { tampil(false); muat(); } else tampil(true);
