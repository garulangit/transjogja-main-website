[Beranda dokumentasi](../README.md) · [Pengujian](PENGUJIAN.md) · [Deployment](DEPLOYMENT.md)

# Memperbarui konten

Berita dan tarif terbit berasal dari [CMS FIMO](CMS-FIMO.md). Situs memakai data bawaan bila API tidak tersedia atau jenis konten belum diterbitkan. Perubahan berkas lokal memerlukan build baru.

## Berita dan pemberitahuan

Kartu pada `/#berita` membuka `/berita/<slug>`. Di FIMO, isi `title` dan `body` dengan teks biasa. Pisahkan paragraf dengan baris kosong. Pertahankan `slug` yang unik saat menyunting judul. Untuk konten lama, situs memakai ID atau judul. Contoh struktur berita untuk pengujian di FIMO atau daftar `news` pada [service.js](../service.js).

```js
{
  slug: 'contoh-layanan',
  title: 'Contoh informasi penumpang',
  date: '2027-01-01',
  category: 'Info layanan',
  summary: 'Ringkasan untuk kartu utama.',
  body: 'Paragraf pertama.\n\nParagraf berikutnya.',
  image: 'bus',
  alt: 'Bus Trans Jogja'
}
```

Nama gambar menunjuk ke `public/media/<image>.webp`. Tanggal tidak menjadwalkan publikasi. Posisi pertama menjadi berita utama. Pengumuman `perubahan-rute-2027` tetap dapat dibuka dari Rute ketika FIMO menampilkan daftar lain.

## Informasi penumpang

| Perubahan | Lokasi di [service.js](../service.js) |
| --- | --- |
| Jam operasi dan durasi transit | `hours` dan `transitMinutes` |
| Tarif reguler dan listrik | `fares`, kolom `regular` dan `electric` |
| Kartu langganan | `card.name`, `holder`, `price`, `balance` pada entri tarif |
| Tempat penjualan dan durasi Travel Pass | `salesStops` dan `passDurations` |
| Tiket anak dan ukuran barang | `childTicket` dan `baggageSize` |
| Kontak dan tautan aplikasi | `displayNumber`, `links`, dan `officeAddress` |

Masukkan rupiah sebagai bilangan bulat, misalnya `3500`. Tarif listrik yang belum tersedia memakai `null`. Biaya per perjalanan kartu mengikuti tarif reguler pada baris yang sama. Jika mengganti gambar, cocokkan nama `public/cards/<id>.png` dengan `card.id`. Periksa tabel di `/#tarif` dan panel di `/#kartu`.

Teks petunjuk lengkap dan catatan tarif berada di [ServiceInfo.jsx](../ServiceInfo.jsx). Bila tarif tunai L-1 sudah tersedia, perbarui juga catatan di bawah tabel.

## Jalur dan halte

Jaringan awal berasal dari [Transport for Yogyakarta](https://s.id/TransitMapYK) edisi 1 November 2026 (CC BY-SA). Halaman pertama [peta jaringan](../public/peta-jaringan.pdf) memuat indeks. Halaman 2–19 memuat diagram perjalanan berdasarkan data situs dan halaman terakhir memuat peta arsip.

### Koreksi operasional 2027

Acuan lintasan adalah PDF *Perubahan Trayek TJ 2027*, peta 1B dan gambar ralat 4 serta 12 dari pengelola. Jalur 11 nonaktif sesuai konfirmasi pengelola. Jalur 4 menggantikan 4A dan 4B, kembali ke Giwangan melalui SMP Kanisius Gayam dan Bausasran. Jalur 12 berputar di Kridosono. Jalur 1B melewati kawasan Among Rogo. Sumber belum memuat tanggal mulai yang spesifik atau selang baru untuk ketiga jalur.

Ralat AMI dan JTT memuat 107 nomor lambung bertugas pada 17 jalur. Hanya nomor lambung operasional yang ditampilkan. Jangan memuat data kendaraan internal. L1 tetap tercantum dari jaringan sebelumnya dengan arahan untuk memeriksa ketersediaan. Kedua ralat belum mencantumkan armada L1. Arsip L2 terpisah di [trial.js](../trial.js).

1. Pertahankan ID fisik di [network.js](../network.js). ID lama tetap tersimpan walaupun tidak lagi ditampilkan. DPRD DIY dua arah, Pakualaman ke Ngabean, Panti Rapih dan Korem ke Kridosono memakai ID terpisah tanpa Maps atau transit sampai operator memastikan koordinat dan pasangan ID. Ombudsman Gejayan dan Makam Santren sudah memiliki ID lama tanpa koordinat.
2. Periksa putaran dan sisi jalan di [sequences.js](../sequences.js). Titik dapat dilalui beberapa kali. Sebelum rilis, konfirmasi pasangan ID, khususnya titik dengan perubahan nama, bersama operator. Jangan menggabungkan dua titik karena namanya sama.
3. Periksa alokasi armada, asal, tujuan, estimasi dan nama per arah di [routes.js](../routes.js). Daftar `corridors` hanya membantu pencarian ruas jalan. Tombol pindah jalur berasal dari ID halte yang sama.
4. Sinkronkan PDF dengan urutan jalur, lambung, tautan peta dan transit. Jalankan [pengujian sebelum rilis](PENGUJIAN.md).
