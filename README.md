# Notanih

Aplikasi kasir dan nota digital untuk usaha kecil. Jalan di browser, dan bisa dipasang di HP atau laptop. Nota bisa berstatus LUNAS atau DP, diberi diskon, lalu dikirim ke pelanggan lewat WhatsApp dalam bentuk link.

- Aplikasi: https://junizarmaulana.github.io/Notanih/
- Rilis: https://github.com/JunizarMaulana/Notanih/releases
- Pembuat: Junizar Maulana (`@junizar_ml`)

## Fitur

- Pratinjau struk yang berubah selama form diisi.
- Link nota pendek (`#n=...`), tanpa gambar Base64 di dalamnya.
- Subtotal, diskon, total akhir, DP, dan sisa tagihan dihitung otomatis.
- Logo dan QRIS tampil di struk (`logo.svg` dan `qris.png`).
- Login kasir dengan PIN `2026`. Nama pelayan bawaan: `JM`.
- Struk bisa dicetak, disimpan sebagai PDF, atau disimpan sebagai PNG.

## Isi folder

```text
index.html     tampilan, perhitungan, dan halaman link nota
sw.js          service worker untuk mode offline
manifest.json  data instalasi aplikasi
icons/         ikon aplikasi
vendor/        Tailwind CSS (hasil build), html2canvas, SheetJS, jsQR, qrcode-generator
logo.svg       logo bawaan
qris.png       gambar QRIS bawaan
```

## Pemakaian

1. Buka alamat aplikasi di Chrome, Edge, atau Safari.
2. Kalau mau dipasang: di Android tekan **Install Aplikasi** atau menu ⋮ lalu "Tambahkan ke layar utama". Di iPhone tekan Share, lalu "Add to Home Screen". Di laptop klik ikon Install di address bar.
3. Isi nama pelayan dan PIN kasir, lalu tekan **Masuk**.
4. Isi **Profil Usaha** sekali: nama, nomor WhatsApp, alamat, Instagram, rekening, logo, dan QRIS. Datanya tersimpan di browser perangkat itu saja.
5. Isi data pelanggan, item, dan diskon. Pilih Lunas atau DP dan metode bayarnya, lalu cek **Pratinjau Struk**.
6. Tekan **Kirim Otomatis ke WhatsApp**, **Simpan PNG**, atau **Cetak / PDF**. Untuk nota DP, link pelanggan memuat QRIS pelunasan.

Untuk ganti pelayan, tekan **Ganti** di sebelah nama pelayan lalu masuk lagi.

## Kirim otomatis dari laptop

Jalankan `npm start` di folder wa-gateway. Tidak perlu mengisi token. Kirim otomatis hanya bekerja di laptop yang menjalankan gateway; di HP, nota dibuka lewat WhatsApp biasa. Jangan commit folder `auth_info`.

## Menjalankan di komputer sendiri

```powershell
git clone https://github.com/JunizarMaulana/Notanih.git
cd Notanih
python -m http.server 8000
```

Buka http://localhost:8000. Tekan Ctrl + C di terminal untuk berhenti. File zip di halaman Releases juga bisa dipakai.

## Mengubah kode

- Setiap kali `index.html`, `logo.svg`, atau `qris.png` berubah, naikkan angka `CACHE_NAME` di `sw.js` supaya perangkat pelanggan mengambil versi baru.
- Kalau class Tailwind berubah, bangun ulang CSS-nya:

```powershell
npx tailwindcss@3 --content index.html -o vendor/tailwind.css --minify
```

- Sebelum push, coba nota DP dengan diskon dan QRIS, lalu buka link `#n=...` di tab Incognito dan cocokkan logo, QRIS, alamat, dan angkanya.

Membuat rilis:

```powershell
git tag -a v1.0.1 -m "Notanih v1.0.1"
git push origin v1.0.1
Compress-Archive -Path index.html, sw.js, manifest.json, logo.svg, qris.png, icons, vendor, README.md -DestinationPath Notanih-v1.0.1.zip -Force
```

Lampirkan zip itu di GitHub, menu Releases.

## Kalau ada masalah

- **Masih tampil versi lama:** tekan Ctrl + F5. Kalau belum berubah, buka F12, Application, Service Workers, Unregister, lalu muat ulang.
- **Nama pelayan masih yang lama:** tekan **Ganti**, lalu masuk lagi.
- **QRIS atau logo tidak muncul:** pastikan nama filenya persis `qris.png` dan `logo.svg`, bukan `qris.png.jpeg`, dan sudah ada di branch `main`.
