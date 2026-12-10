/* =================================================================
   DATA WEBSITE CETIYA CAGADHAMMA
   Semua isi website diubah di file ini saja. Halaman lain tidak perlu disentuh.
   Teks bertanda [ ... ] masih contoh dan perlu diganti dengan data asli.
   ================================================================= */
window.CETIYA = {

  /* ---------- Sambungan ke Google Sheet (admin) ----------
     Tempel URL Web App Apps Script Cetiya (berakhiran /exec).
     Bila sudah diisi, semua isi website diambil dari Sheet lewat halaman admin,
     dan isi di bawah ini hanya dipakai sebagai cadangan. */
  api: 'https://script.google.com/macros/s/AKfycbyH6m9SYmj70YSREleiRW6fbmrncfKLUBvyAn46TypWvtT3M2KnpNUeXg-fKtCGyy4/exec',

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

  /* ---------- Agenda ----------
     tanggal format TAHUN-BULAN-HARI. Agenda yang tanggalnya sudah lewat otomatis tidak tampil. */
  agenda: [
    { tanggal: '2026-12-20', jam: '08.00 – 11.00 WIB', judul: '[Puja Bakti & Dhammadesana]', kategori: 'Puja Bakti',
      tempat: '[Ruang Dhammasala Cetiya]', keterangan: '[Puja bakti bersama dilanjutkan ceramah Dhamma oleh pembicara tamu.]' },
    { tanggal: '2027-01-10', jam: '07.00 – 12.00 WIB', judul: '[Bakti Sosial Awal Tahun]', kategori: 'Sosial',
      tempat: '[Lingkungan sekitar cetiya]', keterangan: '[Pembagian sembako untuk warga sekitar. Terbuka bagi relawan.]' },
  ],

  /* ---------- Artikel ----------
     id = alamat artikel (huruf kecil, tanpa spasi). isi = daftar paragraf.
     gambar boleh dikosongkan, atau isi nama file gambar di folder ini.
     contoh: true menandai artikel sebagai contoh; hapus baris contoh bila artikel asli. */
  artikel: [
    { id: 'mengenal-puja-bakti', contoh: true, tanggal: '2026-12-08', kategori: 'Dasar Dhamma', penulis: 'Tim Cetiya Cagadhamma', gambar: '',
      judul: 'Mengenal Puja Bakti: Lebih dari Sekadar Ritual',
      ringkas: 'Puja bakti bukan permohonan kepada sosok yang disembah, melainkan latihan batin untuk mengingat kebajikan Buddha, Dhamma, dan Saṅgha.',
      isi: [
        'Bagi banyak orang, puja bakti terlihat seperti rangkaian bacaan dan sikap hormat di depan altar. Namun dalam tradisi Buddhis, puja bakti adalah sarana melatih batin: menenangkan pikiran, menumbuhkan rasa hormat, dan mengingat kembali tujuan kita menjalani kehidupan yang baik.',
        'Persembahan lilin, dupa, dan bunga memiliki makna perenungan. Lilin melambangkan cahaya kebijaksanaan yang mengusir kegelapan batin. Harum dupa mengingatkan pada keharuman sīla, perilaku yang baik. Bunga yang segar lalu layu mengingatkan bahwa segala sesuatu yang berkondisi tidaklah kekal.',
        'Ketika membaca Tisaraṇa, kita menegaskan kembali perlindungan kepada Buddha sebagai guru, Dhamma sebagai ajaran, dan Saṅgha sebagai teladan. Ketika membaca Pañcasīla, kita memperbarui tekad untuk menjaga ucapan dan perbuatan.',
        'Karena itu, puja bakti paling bermanfaat bila dilakukan dengan penuh perhatian, bukan sekadar diucapkan. Bacalah perlahan, pahami terjemahannya, dan bawalah semangatnya ke dalam kehidupan sehari-hari.',
      ] },
    { id: 'makna-berdana', contoh: true, tanggal: '2026-11-24', kategori: 'Renungan', penulis: 'Tim Cetiya Cagadhamma', gambar: '',
      judul: 'Cāga: Belajar Melepas Melalui Berdana',
      ringkas: 'Berdana bukan soal besar kecilnya pemberian, tetapi tentang ketulusan hati dan latihan untuk melepaskan kemelekatan.',
      isi: [
        'Cāga berarti kemurahan hati atau kerelaan untuk melepas. Dalam ajaran Buddha, berdana (dāna) adalah langkah pertama dalam berbuat kebajikan karena dapat dilakukan oleh siapa saja, kapan saja.',
        'Nilai sebuah dana tidak diukur dari jumlahnya. Pemberian kecil yang diberikan dengan hati gembira sebelum, saat, dan sesudah memberi jauh lebih bermakna daripada pemberian besar yang disertai rasa berat hati.',
        'Dana juga tidak selalu berupa uang. Waktu, tenaga, perhatian, ilmu, dan senyuman yang tulus adalah bentuk dana yang tak kalah berharga. Ketika kita membantu membersihkan tempat ibadah atau menemani teman yang sedang kesulitan, kita sedang berlatih cāga.',
        'Semakin sering kita berlatih memberi, semakin ringan batin kita dari keserakahan. Inilah buah sejati dari berdana: hati yang lapang dan bahagia.',
      ] },
    { id: 'meditasi-cinta-kasih', contoh: true, tanggal: '2026-11-10', kategori: 'Meditasi', penulis: 'Tim Cetiya Cagadhamma', gambar: '',
      judul: 'Memulai Meditasi Cinta Kasih (Mettā Bhāvanā)',
      ringkas: 'Panduan singkat bagi pemula untuk mengembangkan cinta kasih, dimulai dari diri sendiri lalu meluas kepada semua makhluk.',
      isi: [
        'Mettā bhāvanā adalah latihan mengembangkan cinta kasih, yaitu harapan tulus agar diri sendiri dan makhluk lain hidup bahagia dan bebas dari penderitaan. Latihan ini cocok bagi pemula karena sederhana dan langsung terasa manfaatnya.',
        'Duduklah dengan nyaman dan tegak, pejamkan mata, lalu sadari napas beberapa saat hingga pikiran lebih tenang. Kemudian ucapkan dalam hati kalimat seperti: "Semoga aku berbahagia, semoga aku bebas dari kebencian dan penderitaan."',
        'Setelah itu, pancarkan harapan yang sama kepada orang yang kita hormati, orang yang kita sayangi, orang yang netral bagi kita, orang yang sulit kita terima, dan akhirnya kepada semua makhluk tanpa terkecuali: "Sabbe sattā bhavantu sukhitattā, semoga semua makhluk berbahagia."',
        'Mulailah dengan lima sampai sepuluh menit setiap hari. Jangan khawatir bila perasaan hangat belum muncul; yang terpenting adalah niat baik yang terus dilatih. Seiring waktu, cinta kasih akan tumbuh secara alami.',
      ] },
  ],

  /* ---------- Laporan dana (contoh) ----------
     jenis: 'Masuk' (nama = donatur) atau 'Keluar' (keterangan wajib). */
  CONTOH: true,
  danaPeriode: 'Desember 2026',
  danaKeperluan: 'operasional dan perayaan Kathina',
  danaMulai: '', danaSelesai: '',
  dana: [
    { tanggal: '2026-12-01', jenis: 'Masuk', nominal: 500000, nama: 'Keluarga Bapak A', keterangan: '' },
    { tanggal: '2026-12-02', jenis: 'Masuk', nominal: 250000, nama: 'Hamba Dhamma', keterangan: '' },
    { tanggal: '2026-12-03', jenis: 'Keluar', nominal: 180000, nama: '', keterangan: 'Bunga dan lilin altar' },
    { tanggal: '2026-12-05', jenis: 'Masuk', nominal: 1000000, nama: 'Ibu B', keterangan: 'Untuk dana Kathina' },
    { tanggal: '2026-12-06', jenis: 'Keluar', nominal: 350000, nama: '', keterangan: 'Pembayaran listrik' },
  ],
  lampiran: [],
};
