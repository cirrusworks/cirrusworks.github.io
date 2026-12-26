# Website Cirrus Works

Situs statis (HTML, CSS, JavaScript biasa) di GitHub Pages, domain `cirrusworks.my.id`. Tidak perlu proses build: unggah isi folder ini ke repo.

## Mengubah isi

| Yang diubah | File |
|---|---|
| Nomor WA, Instagram, daftar produk halaman utama | `assets/data-situs.js` |
| Tampilan halaman utama | `assets/landing.css`, tombol dan ikon di `assets/tombol.css` |
| Toko BMJ | `bmj/index.html` (isi), `bmj/bmj.css` (tampilan), `bmj/bmj.js` (menu, status buka) |
| Cetiya Cagadhamma | lewat halaman admin Cetiya, cadangannya di `cetiyacagadhamma/data.js` |
| Halaman admin | `admin/`, tiap halaman punya file `.css` dan `.js` sendiri |

## Aturan keamanan yang perlu dijaga

- Setiap halaman punya `Content-Security-Policy` di bagian `<head>`. Skrip hanya boleh dari file `.js` di repo ini. Skrip yang ditulis langsung di HTML atau `onclick="..."` akan diblokir.
- Alamat Apps Script tertulis di dua tempat: file `.js`/`data.js` dan baris CSP (`connect-src`) halaman yang memakainya. Kalau alamat `/exec` berganti, ubah keduanya.
- Menambah layanan luar (gambar, API, video) berarti menambah alamatnya di baris CSP halaman itu.
- Jangan menulis kata sandi, kunci, atau nomor pribadi di file mana pun. Isi repo dan riwayatnya bisa dibaca siapa saja.
- Data dari Google Sheet wajib melewati `esc()` sebelum ditampilkan.
- Sesi admin tersimpan per tab dan berakhir setelah 30 menit tanpa aktivitas (`data-menit` di tag `sesi.js`; panitia Kathina 120 menit).
