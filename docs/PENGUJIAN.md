[README](../README.md) · [Kontribusi](../CONTRIBUTING.md)

# Pengujian sebelum rilis

Jalankan `npm test` lalu `npm run build` dengan `VITE_CMS_API_URL` terisi. Pengujian di [routes.test.js](../routes.test.js) mencakup 18 putaran termasuk L1, 502 titik, 495 koordinat, 107 nomor lambung, koneksi dua arah per ID, pencarian dan tautan berita.

Jalankan `npx vite preview` untuk memeriksa tampilan. Gunakan layar desktop 1440 × 900 dan ponsel 390 × 844 sebagai acuan [galeri](../README.md#tampilan).

| Tindakan | Hasil yang diharapkan |
| --- | --- |
| Gulir dari awal ke tengah lalu kembali | Papan Jl. Malioboro terlihat dari kabin, pegangan berayun, dan bus kembali ke posisi awal |
| Klik **Rute**, lalu pindahkan kursor | Tab tetap aktif sampai pengguna berpindah bagian |
| Klik **Layanan** | Panduan dan tarif langsung terlihat dalam satu bagian tanpa submenu. Cek juga tautan langsung ke `/#panduan` dan `/#tarif` |
| Buka **Tentang** | Submenu berisi Profil Perusahaan, Sejarah, Visi Misi, Bantuan, dan Aplikasi Trans Jogja. Tiga pilihan pertama membuka panel yang dituju, dua lainnya menuju bagian terkait |
| Periksa header pada lebar 1120 dan 1121 piksel | Menu ringkas berganti menjadi enam tab yang tidak bertumpuk |
| Cari `Malioboro 1`, pilih 1A lalu 8 | Detail menampilkan halte perpindahan pada jalur 8 |
| Cari `11`, `bus 11`, `4B`, `bus 72`, `bus 126` | Berturut-turut muncul status nonaktif, 1A, 4, 2A dan 12 |
| Pindah dari 1B di Among Rogo | Pilihan 2B atau 2A sesuai sisi jalan. ID dan tautan Maps tidak berubah saat berpindah |
| Pindah dari 4 ke 10 di Stasiun Lempuyangan dan dari 12 ke 1A di Kridosono | Halte di jalur tujuan disorot dan menampilkan nomor jalur asal |
| Buka Peta jaringan | Indeks, halaman jalur, nomor transit dan tautan Maps dapat dipilih. Peta lama berlabel arsip |
| Buka berita, salin tautan, muat ulang, buka berita lain, pilih Semua berita | Artikel sesuai URL dan tautan kembali ke `/#berita` |
| Coba snapshot FIMO terbit lalu API tidak tersedia | Berita dan tarif mengikuti snapshot jika ada, data bawaan tetap tersedia saat gagal |
| Buka `/#kartu` langsung, lalu muat ulang | Panel terbuka dan empat gambar kartu tersedia |
| Buka **Cara transit**, klik area kosong, lalu ulangi dengan Escape saat fokus di panel | Panel menutup dengan kedua cara |
| Buka menu ponsel dan pilih **Berita** | Menu menutup dan bagian Berita terlihat |
| Ganti tema dan muat ulang | Pilihan tersimpan jika penyimpanan lokal tersedia |
| Aktifkan pengurangan gerak | Ilustrasi statis dan navigasi tetap berfungsi |
| Gunakan Tab dan Enter | Fokus terlihat dan kontrol bisa dioperasikan tanpa mouse |

Jika menemukan masalah, catat URL, ukuran layar, browser, langkah reproduksi, serta hasil aktual dan yang diharapkan.
