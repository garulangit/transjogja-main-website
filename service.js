export const hours = '05.30–20.30 WIB'
export const transitMinutes = 90
export const childTicket = { age: 3, height: 90 }
export const passDurations = ['1 hari', '3 hari', '1 minggu', '2 minggu']
export const baggageSize = '50 × 30 × 80 cm'

// Informasi rute tetap dapat dibuka dari pencarian saat FIMO mengganti feed berita.
export const serviceUpdate = {
  slug: 'perubahan-rute-2027',
  title: 'Perubahan rute Trans Jogja tahun 2027',
  category: 'Info layanan',
  image: 'bus', alt: 'Bus kuning Trans Jogja di area pemberhentian',
  summary: 'Jalur 4 menggantikan 4A dan 4B. Cek lintasan baru 1B dan 12 serta penghentian layanan jalur 11 sebelum berangkat.',
  body: 'Jika biasanya Anda naik 4A atau 4B, kini cari bus bernomor 4. Perhatikan arah perjalanan karena halte yang dilewati saat pergi dan pulang berbeda.',
  changes: [
    { id: '4', title: 'Giwangan – Condongcatur',
      body: 'Dari Giwangan, bus melewati Stasiun Lempuyangan, Tarumartani, APMD, UIN Sunan Kalijaga dan Gejayan. Arah kembali ke Giwangan melalui Flyover Lempuyangan, SMP Kanisius Gayam, Bausasran dan Pakualaman.' },
    { id: '1B', title: 'Adisutjipto – Ngabean',
      body: 'Kedua arah kini melalui kawasan Among Rogo dan DPRD DIY. Dari Adisutjipto, bus melewati Babarsari. Dari Ngabean, bus melewati Taman Pintar dan Pakualaman.' },
    { id: '12', title: 'Pakem – Kridosono',
      body: 'Jalur 12 kini menghubungkan Terminal Pakem dan Kridosono melalui kampus UII, RS Sardjito dan kawasan Cik Di Tiro. Bus ini tidak lagi menuju Terminal Condongcatur.' },
    { id: '11', title: 'Layanan dihentikan',
      body: 'Jalur Giwangan – Cik Di Tiro tidak beroperasi. Cari nama halte asal dan tujuan untuk memeriksa pilihan jalur lain.' },
  ],
}

export const news = [
  serviceUpdate,
  { slug: 'trans-jogja-run-2026', category: 'Kegiatan', date: '2026-05-31',
    title: 'Trans Jogja Run 2026 di Jogja Expo Center',
    image: 'run26', alt: 'Poster Trans Jogja Run 2026',
    body: 'Jogja Expo Center (JEC) menjadi lokasi Trans Jogja Run pada 31 Mei 2026. Peserta dapat memilih dua jarak lari, 5K dan 10K.\n\nPada 2025, kegiatan ini berlangsung di Stadion Kridosono dengan satu jarak lari, 5K. Edisi 2026 menambahkan pilihan 10K bagi peserta yang ingin menempuh jarak lebih jauh.' },
  { slug: 'lari-5k-kridosono-2025', category: 'Kegiatan', date: '2025-02-23',
    title: 'Lari 5K dari Stadion Kridosono',
    image: 'run25', alt: 'Poster Trans Jogja Run 2025',
    body: 'Stadion Kridosono menjadi titik awal Trans Jogja Run pada 23 Februari 2025. Peserta menjelajahi pusat Kota Yogyakarta dengan berlari sejauh lima kilometer.\n\nUntuk berkunjung ke kawasan stadion dengan Trans Jogja, masukkan “Kridosono” di kolom pencarian halte. Pilih jalur untuk melihat urutan pemberhentian dan pilihan transit.' },
  { slug: 'mengenal-qris-tap', category: 'Pembayaran',
    title: 'Mengenal QRIS Tap di Trans Jogja',
    image: 'qris', alt: 'Peluncuran Jelajah QRIS Tap Nasional',
    body: 'Dalam agenda Jelajah QRIS Tap Nasional, Trans Jogja memperkenalkan pembayaran dengan mendekatkan ponsel ke pembaca NFC.\n\nSebelum naik, tanyakan kepada petugas apakah bus yang akan Anda gunakan sudah menerima QRIS Tap. Siapkan metode pembayaran lain jika layanan belum tersedia.' },
]

const specialCard = { price: 30000, balance: 20000 }
export const fares = [
  { type: 'Tunai', regular: 3500, electric: null },
  {
    type: 'Nontunai', regular: 2700, electric: 2700,
    card: { id: 'reguler', name: 'Reguler', price: 50000, balance: 50000, holder: 'Untuk umum' },
  },
  {
    type: 'Pelajar', regular: 500, electric: 500, note: 'Kartu Khusus Pelajar (KKP)',
    card: { ...specialCard, id: 'pelajar', name: 'Kartu Khusus Pelajar (KKP)',
      holder: 'Untuk pelajar SD hingga SMA. Mahasiswa tidak termasuk.' },
  },
  {
    type: 'Lansia', regular: 2000, electric: 2000, note: 'Kartu khusus merah',
    card: { ...specialCard, id: 'lansia', name: 'Kartu lansia', holder: 'Untuk lansia' },
  },
  {
    type: 'Penyandang disabilitas', regular: 2000, electric: 2000, note: 'Kartu khusus kuning',
    card: { ...specialCard, id: 'disabilitas', name: 'Kartu disabilitas', holder: 'Untuk penyandang disabilitas' },
  },
]

export const cards = fares.filter(fare => fare.card).map(({ card, regular }) => ({ ...card, fare: regular }))

export const salesStops = ['Jombor', 'Pakem', 'Taman Pintar', 'Palbapang', 'Amplaz', 'Bandara Adisutjipto', 'Giwangan']
export const rupiah = value => 'Rp' + value.toLocaleString('id-ID')

const displayNumber = '+62 819-0402-0535'
const number = displayNumber.replace(/[^0-9]/g, '')
const email = address => ({ icon: 'mail', label: address, href: 'mailto:' + address })
const phone = local => ({ icon: 'phone', label: local, href: 'tel:+62' + local.slice(1).replace('-', '') })

export const links = {
  play: { icon: 'play', label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=ngi.transjogja.apppublic' },
  apple: { icon: 'apple', label: 'App Store', href: 'https://apps.apple.com/id/app/trans-jogja/id1495791016' },
  lost: { icon: 'bag', label: 'Cek barang tertinggal', href: 'https://drive.google.com/drive/folders/1jZbkoQBfBBKuUPXAUBcPx5wXmcVH1_md' },
  whatsapp: { icon: 'whatsapp', label: 'WhatsApp · ' + displayNumber, href: 'https://wa.me/' + number },
  sms: { icon: 'message', label: 'SMS · ' + displayNumber, href: 'sms:+' + number },
  office: [phone('0274-451034'), phone('0274-451035'), email('sekretariat@anindya.co.id')],
  instagram: { icon: 'instagram', label: '@transjogja_official', href: 'https://www.instagram.com/transjogja_official/' },
  company: { icon: 'globe', label: 'PT Anindya Mitra Internasional', href: 'https://anindya.co.id/' },
}

export const officeAddress = 'Kompleks JEC, Jl. Janti Km 4, Gedongkuning, Banguntapan, Bantul, D.I. Yogyakarta 55198.'
