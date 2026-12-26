# 🧾 Notanih — Aplikasi Nota Digital & Kasir PWA

**Notanih** adalah aplikasi kasir dan nota digital berbasis web (PWA) yang ringan, bisa dipasang di HP maupun laptop, mendukung pembayaran **LUNAS & DP**, **diskon**, **QRIS**, serta link nota digital pendek (`#n=...`) yang rapi untuk dikirim ke pelanggan lewat WhatsApp.

🌐 **Link Aplikasi Live:** https://junizarmaulana.github.io/Notanih/  
📦 **Halaman Rilis:** https://github.com/JunizarMaulana/Notanih/releases  
👨‍💻 **Developer:** Junizar Maulana (`@junizar_ml`)

---

## ✨ Fitur Utama
- ⚡ **Live Thermal Receipt:** Pratinjau struk langsung berubah saat kamu mengetik.
- 🔗 **URL Nota Digital Pendek (`#n=...`):** Tanpa Base64 panjang sehingga aman dan rapi dikirim ke WhatsApp.
- 🧮 **Perhitungan Otomatis:** Mendukung `SUBTOTAL`, `DISKON`, `TOTAL AKHIR`, `LUNAS`, dan `DP` (beserta sisa tagihan).
- 💳 **QRIS & Logo Statis:** Otomatis memuat `./logo.svg` dan `./qris.png` langsung di dalam kertas struk.
- 👤 **Login Kasir / Pelayan:** Menggunakan **PIN Universal `2026`** (default nama pelayan: **`JM`**).
- 📲 **PWA (Progressive Web App):** Bisa dipasang di layar utama HP atau sebagai aplikasi di laptop.
- 💾 **Cetak / Simpan PDF:** Struk bisa langsung dicetak atau disimpan sebagai PDF.

---

## 📁 Struktur File Utama
```text
Notanih/
├── index.html   # Kode utama aplikasi, UI, logika hitung, & render nota (#n=...)
├── sw.js        # Service Worker PWA (mode offline)
├── manifest.json # Data instalasi PWA
├── icons/       # Ikon aplikasi PNG
├── vendor/      # Library lokal: Tailwind CSS (hasil build), html2canvas, SheetJS
├── logo.svg     # Logo bisnis default (fallback setelah localStorage)
├── qris.png     # Gambar QRIS statis untuk pelunasan tagihan
└── README.md    # Dokumentasi panduan ini
```
📱 Cara Menggunakan di HP (Dari Awal Sampai Selesai)
Buka Aplikasi

Buka browser (Chrome di Android / Safari di iPhone).

Kunjungi: https://junizarmaulana.github.io/Notanih/

Pasang ke Layar Utama (Opsional, Direkomendasikan)

Android (Chrome): Tekan tombol Install di pojok kanan atas aplikasi, atau menu ⋮ → Instal aplikasi / Tambahkan ke layar utama.

iPhone (Safari): Ketuk ikon Share → Add to Home Screen.

Login Pelayan / Kasir

Masukkan Nama Pelayan (contoh: JM).

Masukkan PIN Universal: 2026.

Tekan Mulai Tugas Kasir.

Atur Profil Bisnis (Sekali Saja)

Buka bagian Pengaturan lalu isi nama usaha, nomor WA, alamat, Instagram, dan rekening bank.

Jika ingin mengganti logo atau QRIS tanpa mengubah file di GitHub, unggah langsung dari menu Pengaturan (tersimpan di localStorage).

Buat Nota Transaksi

Isi nama pelanggan, nomor WA, daftar item, harga, dan diskon (jika ada).

Pilih status LUNAS atau DP beserta nominal dan metode bayar (QRIS / Cash / Transfer).

Cek hasil akhirnya pada pratinjau Live Thermal Receipt.

Kirim ke Pelanggan / Cetak

Tekan tombol Kirim ke WhatsApp atau salin link nota digital (#n=...).

Pelanggan akan melihat struk lengkap beserta gambar QRIS di dalam kertas struk untuk sisa pelunasan (jika status DP).

Untuk menyimpan salinan, tekan Cetak / Simpan PDF.

Ganti Pelayan

Tekan tombol Ganti di samping badge Pelayan: ... pada pojok kanan atas, lalu login ulang dengan nama baru + PIN 2026.

💻 Cara Menggunakan di Laptop
Opsi A: Langsung Lewat Browser (Paling Cepat)
Buka Chrome atau Edge di laptop.

Kunjungi https://junizarmaulana.github.io/Notanih/.

(Opsional) Klik ikon Install App di sebelah kanan address bar browser agar Notanih terbuka seperti aplikasi desktop tersendiri.

Login dengan Nama Pelayan (JM) dan PIN 2026, lalu gunakan seperti biasa.

Opsi B: Menjalankan Secara Offline / Lokal di Laptop (Windows)
Siapkan File

Download Notanih-v1.0.0.zip dari halaman Releases, lalu Extract ke folder (contoh: C:\Users\THINKPAD\Notanih).

Atau clone lewat Git:

PowerShell
git clone [https://github.com/JunizarMaulana/Notanih.git](https://github.com/JunizarMaulana/Notanih.git)
cd Notanih
Jalankan Server Lokal
(Disarankan memakai server lokal agar sw.js, ./logo.svg, dan ./qris.png berjalan normal.)

PowerShell
python -m http.server 8000
Buka di Browser

Kunjungi http://localhost:8000 (gunakan tab Incognito untuk mengecek tampilan bersih seperti di HP pelanggan).

Hentikan Server

Saat selesai, tekan Ctrl + C di jendela PowerShell.

🛠️ Cara Mengembangkan (Developer Guide)
Masuk ke Folder Proyek

PowerShell
cd C:\Users\THINKPAD\Notanih
Edit File yang Diperlukan

index.html — untuk mengubah tampilan, logika perhitungan, default pelayan (CASHIER_KEY || 'JM'), atau render nota digital (#n=...).

logo.svg — ganti dengan logo bisnis baru (gunakan nama file yang sama).

qris.png — ganti dengan gambar QRIS baru (gunakan nama file yang sama, pastikan bukan .png.jpeg).

Wajib Naikkan Versi Cache PWA (sw.js)

Setiap kali selesai mengubah index.html, logo.svg, atau qris.png, naikkan angka versi CACHE_NAME di sw.js (misalnya dari notanih-pwa-v14 ke notanih-pwa-v15) agar HP pelanggan otomatis memuat versi terbaru.

Bangun Ulang CSS Jika Mengubah Class Tailwind

PowerShell
npx tailwindcss@3 --content index.html -o vendor/tailwind.css --minify

WA Gateway (Kirim Otomatis dari Laptop)

Jalankan `npm start` di folder wa-gateway, lalu tempel isi gateway-token.txt ke Profil Usaha → Token WA Gateway. Kirim otomatis hanya bekerja di laptop yang menjalankan gateway; di HP, nota dibuka lewat WhatsApp biasa. Jangan commit gateway-token.txt atau folder auth_info.

Uji Lokal Sebelum Push

PowerShell
python -m http.server 8000
Buka http://localhost:8000 lalu tekan Ctrl + F5.

Uji skenario DP + Diskon + QRIS, lalu buka link #n=... di tab Incognito untuk memastikan logo, QRIS, alamat, dan angka sudah sama persis.

Commit & Push ke GitHub

PowerShell
git status
git add index.html sw.js manifest.json logo.svg qris.png icons vendor README.md .gitignore
git commit -m "feat: deskripsi singkat perubahan"
git push origin main
Buat Rilis Baru (Opsional, Saat Ada Versi Baru)

PowerShell
git tag -a v1.0.1 -m "Notanih v1.0.1"
git push origin v1.0.1
Compress-Archive -Path index.html, sw.js, manifest.json, logo.svg, qris.png, icons, vendor, README.md -DestinationPath Notanih-v1.0.1.zip -Force
Buka GitHub → Releases → Draft a new release → pilih tag baru → lampirkan .zip → Publish release.

❓ Pemecahan Masalah Singkat
Tampilan masih versi lama di HP / Laptop: Tekan Ctrl + F5, atau buka F12 → Application → Service Workers → Unregister, lalu muat ulang halaman.

Nama Pelayan masih nama lama: Klik tombol Ganti di pojok kanan atas aplikasi, lalu login kembali dengan JM dan PIN 2026.

Gambar QRIS / Logo tidak muncul: Pastikan nama file persis qris.png dan logo.svg (tidak ada ekstensi ganda) serta sudah di-push ke branch main.

Designed & Developed by Junizar Maulana • Notanih PWA


---

### 2. Cara Menyimpan ke `README.md` dan Push ke GitHub

Jalankan di PowerShell:

```powershell
cd C:\Users\THINKPAD\Notanih
notepad README.md
Jika muncul dialog Create new file?, klik Yes.

Copy-paste seluruh isi blok README.md di atas, lalu tekan Ctrl + S dan tutup Notepad.

Push README.md ke GitHub:

PowerShell
git add README.md
git commit -m "docs: add complete README with icons and laptop/mobile guide"
git push origin main
