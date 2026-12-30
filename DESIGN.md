# Panduan desain Trans Jogja

[Galeri tampilan](README.md#tampilan) · [Pengujian](docs/PENGUJIAN.md)

## Tampilan saat ini

- Gunakan Plus Jakarta Sans dari [public/fonts](public/fonts/) dengan fallback sans-serif. Judul utama memakai bobot 800.
- Gunakan variabel tema di [style.css](style.css). Hijau `#0e4a31` menjadi warna utama, kuning `#fdc421` menandai aksi, dan krem `#fffdf6` menjadi latar mode terang.
- Pertahankan nomor dan warna jalur. Pastikan teks tetap terbaca di tema terang dan gelap.
- Tab yang mewakili bagian aktif memakai `aria-current="location"`. Pertahankan indikator fokus untuk pengguna keyboard.
- Pada lebar hingga 1120 piksel, navigasi berpindah ke menu ringkas. Cek agar kontrol dan tabel dapat dibaca tanpa menggulir secara horizontal.
- Panorama berukuran 5400 × 600 dan bus 1200 × 440. Jika ilustrasi diganti, periksa titik pusat jendela, posisi ban, dan koordinat papan Malioboro di [Scenery.jsx](Scenery.jsx).

## Interaksi

- Sinkronkan bus dan latar dengan guliran tanpa mengambil alih roda atau sentuhan. Sediakan tautan langsung ke jalur dan hormati prefers-reduced-motion.
- Gerakkan kota lebih cepat daripada gunung. Saat bus berhenti, tampilkan halte dan tautan ke jalur yang melaluinya. Pertahankan akses pencarian saat animasi dinonaktifkan.
- Cari berdasarkan nomor jalur atau nama halte. Ketika berpindah jalur, fokuskan halte penghubung dan tampilkan jalur asal.
- Konfirmasikan tarif, jadwal, dan status layanan kepada operator sebelum memperbarui informasi.


## Referensi awal

Referensi dari [VoltAgent](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc/design-md).

- Uber untuk ilustrasi kota, navigasi ringkas dan tombol berbentuk kapsul.
- Wise untuk judul tebal, aksen hijau limau #beff71 dan kartu putih di atas hijau muda.
- Airbnb untuk kolom pencarian membulat dengan ikon dan ruang sentuh lebar.

## Audit visual dan keputusan untuk feat/ui-polish

| Bagian | Sebelumnya | Perubahan dan alasan |
| --- | --- | --- |
| Navigasi | Tab aktif dan tautan peta sama-sama hijau solid | Garis bawah dan latar lembut menandai lokasi. Peta tetap menjadi aksi solid. Logo dan isi mengikuti tepi kolom yang sama. |
| Beranda | Slogan, judul, jam, tarif dan tautan aplikasi bersaing | Jam tetap di bawah judul. Cari rute membuka pencarian lokal, Lihat tarif menuju tabel. Aplikasi tetap di menu Tentang. |
| Layanan | Kepala tabel menyatu dengan baris data | Latar kontras ringan, angka tabular dan sorotan pada panduan terbuka memudahkan perbandingan. |
| Rute | Pertanyaan umum dan label kecil mengulang fungsi | Judul Rute dan halte langsung menjelaskan cakupan pencarian. Batas input lebih jelas. Warna nomor jalur dipertahankan. |
| Galeri | Titik saja untuk memperkirakan posisi | Judul dan nomor foto melengkapi tombol panah. Indikator aktif lebih panjang dan lebih gelap pada tema terang. |
| Berita | Artikel tanpa tanggal selalu berlabel Inovasi pembayaran | Tampilkan tanggal hanya jika tersedia. Permukaan kartu memisahkan setiap berita dari CMS. |
| Komersial dan Karier | Label kategori diikuti judul panjang | Judul menyebut tujuan. Ikon surat menunjukkan bahwa pertanyaan lowongan membuka email. |
| Tentang dan Bantuan | Panel aktif dan tautan kontak sulit dibedakan dari teks biasa | Sorot panel terbuka, garis bawahi kontak, pertahankan aksi barang tertinggal. |
| Aplikasi | Jarak antarkolom berbasis persentase | Jarak mengikuti skala bagian lain. Pertahankan latar hijau dan identitas toko. |

### Spesifikasi

- Jarak isi dalam piksel menggunakan 4 untuk detail, 8 untuk ikon dan label, 12 untuk kontrol, 16 untuk kartu dan tepi HP, 24 untuk kelompok, 32 untuk pemisah besar dan 48 untuk bagian. Lebar isi maksimum 1184. Koordinat ilustrasi, animasi dan ukuran media mengikuti proporsi aset.
- Plus Jakarta Sans. Judul beranda responsif sampai 112/1.1, bobot 800. Judul bagian memakai `--title` 32, 40 atau 48/1.15, bobot 800. Judul artikel 24/1.3, bobot 800. Isi 16/1.55–1.65, bobot 500. Navigasi 14, bobot 700. Label ringkas 12–14. Judul aplikasi menyesuaikan ruang di samping logo.
- Ikon garis pada bidang 24, tebal 1.85, ujung dan sambungan bulat. Gunakan 16 untuk petunjuk arah, 20 untuk aksi, 24 untuk kategori. Logo, ilustrasi dan lencana jalur memiliki aturan sendiri.
- Gunakan `--heading` untuk judul, `--muted` untuk keterangan, `--surface` untuk kartu, `--tint` untuk pilihan aktif, `--gold` untuk aksi utama dengan teks hijau tua. Gunakan token tema agar mode gelap mengikuti kontras yang sesuai.
- Kontrol utama bersudut 12, kartu dan pencarian memakai `--radius` 16. Kartu diam berbatas 1 piksel. Pencarian dan kartu rute saat diarahkan memakai `--lift` 0 4px 16px #052e1e12. Menu mengambang memakai bayangan lebih kuat. Fokus keyboard memakai garis 3 piksel berjarak 4 piksel, input memakai garis 2 piksel pada wadah. Saat ditekan, kontrol meredup sesaat.
