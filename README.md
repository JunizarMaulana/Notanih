# Notanih — Generator Nota & Katalog Jasa Digital

![Notanih Banner](https://img.shields.io/badge/Notanih-Generator%20Nota%20%26%20Katalog-indigo?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active%26Ready-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Notanih** adalah aplikasi web modern 100% *client-side* yang dirancang khusus untuk UMKM, freelancer, dan penyedia jasa mahasiswa dalam membuat nota/struk profesional, mengelola katalog layanan, serta membagikan transaksi secara instan melalui WhatsApp atau mengunduhnya sebagai gambar PNG berkualitas tinggi.

Repositori Resmi: [https://github.com/JunizarMaulana/Notanih](https://github.com/JunizarMaulana/Notanih)
Demo Aplikasi: [https://junizarmaulana.github.io/Notanih/](https://junizarmaulana.github.io/Notanih/)

---

## 🚀 Fitur Utama

1. **Buat Nota & Struk Profesional (Live Preview Real-Time)**
   - Layout *split-screen* responsif (Form di kiri, Preview Struk di kanan).
   - Penomoran Nota otomatis format `INV-YYYYMMDD-XXX`.
   - Status pembayaran fleksibel: **LUNAS**, **DP / Uang Muka** (dengan kalkulasi sisa tagihan otomatis), dan **BELUM LUNAS**.
   - Pengaturan item dinamis (tambah, hapus, ubah kuantitas & harga).
   - Diskon fleksibel (berdasarkan nominal Rupiah atau persentase %).
   - Catatan tambahan dan metode pembayaran (Transfer Bank, E-Wallet, Tunai, dll).

2. **Katalog Layanan & CRUD Terintegrasi**
   - Manajemen daftar jasa/produk lengkap dengan harga dan kategori.
   - Dilengkapi data bawaan (*default*) untuk kebutuhan jasa mahasiswa (Pembuatan Website/Aplikasi, Desain Poster/Twibbon, Pengetikan & Formatting Skripsi/Makalah, Olah Data SPSS/Excel, Cetak & Print Dokumen).
   - Fitur pencarian instan dan tombol **"Masukkan ke Nota"** dengan 1-klik.
   - Data tersimpan secara aman di browser (`localStorage`).

3. **Profil Usaha & Pilihan 3 Tema Struk**
   - Pengaturan Nama Usaha, Tagline, Alamat, No. WhatsApp Admin, dan Info Rekening/E-Wallet.
   - Unggah Logo Usaha & QRIS Pembayaran (tersimpan otomatis dalam bentuk Base64).
   - Pilihan 3 tema visual struk yang elegan:
     - *Thermal Struk Klasik* (Monospace ala mesin kasir térmal).
     - *Modern Clean Dark* (Tampilan gelap elegan dengan aksen amber/oranye).
     - *Aesthetic Pastel UMKM* (Tampilan lembut modern dengan border halus).

4. **Ekspor & Berbagi Instan**
   - **Download PNG**: Render struk menjadi gambar PNG tajam (skala 2x) menggunakan `html2canvas` dengan penamaan file otomatis `Notanih-[NamaPelanggan]-[NoNota].png`.
   - **Cetak / PDF**: Dioptimalkan dengan CSS `@media print` khusus area struk.
   - **Kirim ke WhatsApp**: Membuka tautan `wa.me` secara otomatis dengan format pesan ringkasan nota yang rapi dan profesional.

5. **Riwayat Transaksi & Omzet**
   - Menyimpan setiap nota yang dibuat ke dalam riwayat lokal.
   - Menampilkan statistik total omzet dan jumlah transaksi.
   - Fitur muat ulang (*load*) atau hapus riwayat dengan mudah.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5 & CSS3** (Single-File Architecture)
- **Tailwind CSS v3** (via CDN) untuk styling modern & responsif.
- **Google Fonts**: *Plus Jakarta Sans* & *JetBrains Mono*.
- **Lucide Icons** (via CDN) untuk ikon modern.
- **html2canvas** (via CDN) untuk konversi preview struk ke gambar PNG.
- **Vanilla JavaScript (ES6+)** dengan penyimpanan `localStorage`.

---

## 📦 Cara Menjalankan Secara Lokal

1. Clone repositori ini ke komputer Anda:
   ```bash
   git clone https://github.com/JunizarMaulana/Notanih.git
   cd Notanih
   ```
2. Buka file `index.html` langsung di browser web favorit Anda (Google Chrome, Mozilla Firefox, Microsoft Edge, dll.), atau jalankan melalui Live Server (VS Code).

---

## 🌐 Cara Deploy ke GitHub Pages

1. Pastikan kode sudah di-push ke repositori GitHub Anda:
   ```bash
   git push origin main
   ```
2. Masuk ke halaman **Repository Settings** di GitHub.
3. Pilih menu **Pages** di bilah sisi kiri.
4. Pada bagian **Build and deployment -> Source**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Situs Notanih Anda akan dapat diakses secara online dalam beberapa menit!

---

## 👨‍💻 Kredit & Pembuat

Dibuat dengan ❤️ oleh **Junizar Maulana** untuk mendukung produktivitas UMKM dan Jasa Mahasiswa Indonesia.

© 2026 Notanih. All rights reserved.
