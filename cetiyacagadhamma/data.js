/* =================================================================
   DATA WEBSITE CETIYA CAGADHAMMA
   Semua isi website diubah di file ini saja. Halaman lain tidak perlu disentuh.
   Teks bertanda [ ... ] masih contoh dan perlu diganti dengan data asli.
   ================================================================= */
window.CETIYA = {

  /* ---------- Identitas & kontak ---------- */
  nama: 'Cetiya Cagadhamma',
  slogan: 'A Home For Learning And Practicing Dhamma',
  watermark: 'Website Masih Dalam Proses Pengembangan',   // kosongkan ('') bila website sudah resmi
  alamat: '[Alamat lengkap cetiya, Kelurahan, Kecamatan, Kota/Kabupaten]',
  linkMaps: '',                       // tempel link Google Maps, kosongkan bila belum ada
  whatsapp: '',                       // format 628xxxxxxxxxx, kosongkan bila belum ada
  instagram: '',                      // tanpa @, contoh: cetiyacagadhamma
  email: '',

  /* ---------- Beranda ---------- */
  sambutan: 'Tempat bersama untuk belajar dan mempraktikkan Dhamma. Terbuka bagi siapa saja yang ingin mengenal ajaran Buddha, bermeditasi, dan berbuat kebajikan.',

  /* ---------- Profil ---------- */
  profil: [
    '[Paragraf 1: sejarah singkat berdirinya Cetiya Cagadhamma, tahun berdiri, dan siapa pendirinya.]',
    '[Paragraf 2: kegiatan utama cetiya, misalnya puja bakti, kelas Dhamma, meditasi, dan kegiatan sosial.]',
  ],
  infoSingkat: [
    ['Berdiri', '[Tahun]'],
    ['Tradisi', '[Theravāda / Mahāyāna / Buddhayāna]'],
    ['Pembina', '[Nama Bhikkhu/Romo Pembina]'],
  ],
  jadwal: [
    ['Puja Bakti Umum', '[Minggu, 08.00 WIB]'],
    ['Sekolah Minggu Buddha', '[Minggu, 10.00 WIB]'],
    ['Meditasi Bersama', '[Rabu, 19.30 WIB]'],
    ['Uposatha', '[Tanggal 1 & 15 penanggalan lunar]'],
  ],

  /* ---------- Visi & misi ---------- */
  visi: '[Menjadi rumah bagi umat untuk belajar dan mempraktikkan Dhamma, sehingga tumbuh pribadi yang berwelas asih, bijaksana, dan bermanfaat bagi sesama.]',
  misi: [
    '[Menyelenggarakan puja bakti dan pembinaan Dhamma secara rutin.]',
    '[Mengembangkan latihan meditasi untuk umat dari berbagai usia.]',
    '[Membina generasi muda melalui Sekolah Minggu dan kegiatan pemuda.]',
    '[Melaksanakan kegiatan sosial dan kebajikan bagi masyarakat sekitar.]',
  ],
  nilai: [
    ['Saddhā', 'Keyakinan'],
    ['Sīla', 'Kemoralan'],
    ['Cāga', 'Kemurahan hati'],
    ['Paññā', 'Kebijaksanaan'],
  ],

  /* ---------- Struktur organisasi ---------- */
  // tingkat 1 = paling atas. foto boleh dikosongkan (akan tampil inisial)
  struktur: [
    { tingkat: 1, jabatan: 'Pembina', nama: '[Nama]', foto: '' },
    { tingkat: 2, jabatan: 'Ketua', nama: '[Nama]', foto: '' },
    { tingkat: 3, jabatan: 'Wakil Ketua', nama: '[Nama]', foto: '' },
    { tingkat: 3, jabatan: 'Sekretaris', nama: '[Nama]', foto: '' },
    { tingkat: 3, jabatan: 'Bendahara', nama: '[Nama]', foto: '' },
    { tingkat: 4, jabatan: 'Seksi Ritual', nama: '[Nama]', foto: '' },
    { tingkat: 4, jabatan: 'Seksi Pendidikan', nama: '[Nama]', foto: '' },
    { tingkat: 4, jabatan: 'Seksi Sosial', nama: '[Nama]', foto: '' },
    { tingkat: 4, jabatan: 'Seksi Pemuda', nama: '[Nama]', foto: '' },
  ],
  periode: '[2025–2028]',

  /* ---------- Donasi ---------- */
  rekening: [
    { bank: '[Nama Bank]', nomor: '[0000000000]', atasNama: '[Atas nama rekening]' },
  ],
  qris: '',                           // nama file gambar QRIS di folder ini, contoh: 'qris.png'
  tujuanDonasi: [
    ['Operasional', 'Listrik, air, kebersihan, dan perlengkapan puja.'],
    ['Pendidikan Dhamma', 'Sekolah Minggu, kelas Dhamma, dan buku.'],
    ['Sosial', 'Bantuan bagi umat dan masyarakat yang membutuhkan.'],
    ['Pembangunan', 'Perawatan dan pengembangan bangunan cetiya.'],
  ],

  /* ---------- Kegiatan akan datang ----------
     tanggal format TAHUN-BULAN-HARI. Kegiatan yang tanggalnya sudah lewat otomatis tidak tampil. */
  kegiatan: [
    { tanggal: '2026-12-20', jam: '08.00 – 11.00 WIB', judul: '[Puja Bakti & Dhammadesana]', kategori: 'Puja Bakti',
      tempat: '[Ruang Dhammasala Cetiya]', keterangan: '[Puja bakti bersama dilanjutkan ceramah Dhamma oleh pembicara tamu.]' },
    { tanggal: '2027-01-10', jam: '07.00 – 12.00 WIB', judul: '[Bakti Sosial Awal Tahun]', kategori: 'Sosial',
      tempat: '[Lingkungan sekitar cetiya]', keterangan: '[Pembagian sembako untuk warga sekitar. Terbuka bagi relawan.]' },
  ],

  /* ---------- Artikel ----------
     id = alamat artikel (huruf kecil, tanpa spasi). isi = daftar paragraf.
     gambar boleh dikosongkan, atau isi nama file gambar di folder ini. */
  artikel: [
    { id: 'contoh-artikel-1', tanggal: '2026-12-01', kategori: 'Renungan', penulis: '[Nama Penulis]', gambar: '',
      judul: '[Judul Artikel Pertama]',
      ringkas: '[Ringkasan singkat artikel, satu sampai dua kalimat, tampil di daftar artikel.]',
      isi: ['[Paragraf pertama artikel.]', '[Paragraf kedua artikel.]'] },
    { id: 'contoh-artikel-2', tanggal: '2026-11-15', kategori: 'Kegiatan', penulis: '[Nama Penulis]', gambar: '',
      judul: '[Judul Artikel Kedua]',
      ringkas: '[Ringkasan singkat artikel kedua.]',
      isi: ['[Paragraf pertama artikel.]', '[Paragraf kedua artikel.]'] },
  ],

  /* ---------- Laporan dana ----------
     Satu baris = satu bulan. Angka tanpa titik.
     Selama CONTOH: true, halaman memberi tanda bahwa angka masih contoh. */
  CONTOH: true,
  saldoAwal: 5000000,
  laporan: [
    { bulan: '2026-09', masuk: 4200000, keluar: 3100000, catatan: 'Listrik, air, perlengkapan puja' },
    { bulan: '2026-10', masuk: 5650000, keluar: 2800000, catatan: 'Kegiatan Sekolah Minggu' },
    { bulan: '2026-11', masuk: 9800000, keluar: 6400000, catatan: 'Perayaan Kathina' },
  ],
};
