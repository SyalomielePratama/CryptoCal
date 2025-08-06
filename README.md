# CryptoCal

CryptoCal adalah aplikasi web sederhana untuk membantu pengguna menganalisis data pasar kripto dan menghitung potensi return investasi. Cocok untuk pemula yang ingin belajar analisis kripto dan React. Aplikasi ini dibangun menggunakan React dan Vite agar proses pengembangan dan penggunaan lebih cepat dan mudah.

CryptoCal menyediakan fitur chart harga, kalkulator return, watchlist favorit, mode gelap, dan dukungan dua bahasa (Indonesia & Inggris). Semua data diambil langsung dari API Binance sehingga data selalu up-to-date.

## Fitur Utama

- **Daftar Pair**: Lihat semua simbol kripto yang tersedia, cari dengan kolom pencarian, dan tandai favorit agar mudah diakses.
- **Chart Section**: Tampilkan grafik harga (OHLC) untuk pair yang dipilih dan interval waktu (misal: 15 menit, 1 jam, dll).
- **Return Calculator**: Hitung potensi keuntungan investasi berdasarkan data historis harga kripto.
- **Mode Gelap**: Ubah tampilan aplikasi menjadi gelap agar nyaman di mata.
- **Bahasa**: Pilih bahasa Indonesia atau Inggris sesuai preferensi.

## Struktur Folder

```
src/
  App.jsx                // Komponen utama aplikasi, logika utama dan layout
  main.jsx               // Entry point React, tempat aplikasi dijalankan
  assets/css/App.css     // Style utama aplikasi
  components/            // Komponen modular:
    ChartSection.jsx     // Grafik harga kripto
    Header.jsx           // Header dan tombol pengaturan
    PairList.jsx         // Daftar simbol kripto dan favorit
    ReturnCalculator.jsx // Kalkulator return investasi
  constants/text.js      // Teks multi-bahasa (Indonesia & Inggris)
  hooks/useFetchSymbols.js // Custom hook untuk mengambil data simbol kripto dari API
  utils/                 // Utility (format angka, ikon, dll)
public/                  // File statis (gambar, favicon, dll)
index.html               // HTML utama aplikasi
vite.config.js           // Konfigurasi Vite
```

## Instalasi & Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan CryptoCal di komputer Anda:

1. **Clone repository**
   Salin kode dari GitHub ke komputer Anda.
   ```bash
   git clone <repo-url>
   cd CryptoCal
   ```
2. **Install dependencies**
   Install semua library yang dibutuhkan agar aplikasi bisa berjalan.
   ```bash
   npm install
   ```
3. **Jalankan aplikasi**
   Mulai server pengembangan agar aplikasi bisa diakses di browser.
   ```bash
   npm run dev
   ```

Setelah langkah di atas, buka browser dan akses `http://localhost:5173` untuk melihat aplikasi.

> **Tips untuk Pemula:**
> - Pastikan sudah install Node.js dan npm di komputer.
> - Jika ada error saat install, coba jalankan perintah dengan hak akses admin atau cek versi Node.js.
> - Untuk edit tampilan, ubah file di folder `src/components` atau `src/assets/css/App.css`.

## Kontribusi

Siapa saja boleh berkontribusi! Jika ingin menambah fitur, memperbaiki bug, atau memperbaiki dokumentasi, silakan buat pull request atau issue di GitHub.

Langkah kontribusi:
1. Fork repository ini ke akun GitHub Anda.
2. Buat branch baru untuk perubahan Anda.
3. Lakukan perubahan dan commit.
4. Buat pull request ke repository utama.

Jika ada pertanyaan, silakan hubungi kontak di bawah.


## Dependencies

Daftar dependencies utama yang digunakan beserta fungsinya:

- **react**: Library utama untuk membangun antarmuka pengguna (UI) berbasis komponen.
- **react-dom**: Untuk merender komponen React ke dalam DOM di browser.
- **bootstrap**: Framework CSS untuk membuat tampilan responsif dan modern dengan komponen siap pakai.
- **bootstrap-icons**: Kumpulan ikon SVG yang mudah digunakan bersama Bootstrap.
- **apexcharts**: Library grafik interaktif untuk menampilkan data chart di aplikasi.
- **react-apexcharts**: Integrasi ApexCharts dengan React agar mudah digunakan sebagai komponen.
- **chart.js**: Library grafik populer untuk visualisasi data seperti line, bar, dan candlestick chart.
- **react-chartjs-2**: Wrapper Chart.js untuk React agar grafik bisa digunakan sebagai komponen React.
- **axios**: Library untuk melakukan HTTP request (fetch data dari API Binance).
- **moment**: Library untuk memanipulasi dan format tanggal/waktu.
- **moment-timezone**: Ekstensi Moment untuk mendukung zona waktu.

## Sumber API

CryptoCal mengambil data simbol dan harga kripto dari beberapa endpoint API Binance:

- **Daftar simbol kripto:**
  - https://api.binance.com/api/v3/exchangeInfo

- **Data harga OHLC (candlestick):**
  - https://api.binance.com/api/v3/klines

- **Harga terkini:**
  - https://api.binance.com/api/v3/ticker/price

Data yang diambil meliputi:
- Daftar simbol kripto
- Data harga OHLC (Open, High, Low, Close)
- Harga terkini setiap pair

## Kontak

Jika ada pertanyaan atau ingin konsultasi, silakan hubungi:

**Syalomiele Pratama**
