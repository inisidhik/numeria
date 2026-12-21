# Numeria — Landing Page

Landing page statis Numeria menggunakan HTML5, CSS3, dan JavaScript murni. Tidak memerlukan React, Vite, Node.js, npm, database, atau proses build.

## Menjalankan secara lokal

1. Clone atau ekstrak repository.
2. Buka folder proyek di VS Code.
3. Buka `index.html` langsung di browser atau jalankan melalui ekstensi Live Server.

## Struktur proyek

```text
numeria/
├── assets/                 # Screenshot gameplay Numeria
├── download/
│   ├── index.html           # Halaman pemilihan platform
│   ├── download.css         # Styling halaman download
│   └── download.js          # Inisialisasi link download
├── config.js               # Konfigurasi URL platform (satu sumber)
├── index.html              # Landing page utama
├── style.css               # Styling landing page
├── script.js               # Interaksi navbar, modal, dan galeri
└── README.md
```

## Mengubah link unduhan

Semua URL platform dikelola di `config.js`, pada objek `downloads`. Untuk merilis APK baru:

1. Buat GitHub Release baru di repository `inisidhik/numeria`.
2. Unggah APK dengan nama file yang konsisten dengan URL di konfigurasi.
3. Perbarui `downloads.android` jika nama file berubah.

Windows dan iOS bernilai `null` sampai file rilisnya tersedia.

## Mengganti screenshot

Ganti file di folder `assets/` dengan nama yang sama:

- `ss1.png` — visualisasi pembelajaran grafik SPLDV.
- `ss2.png` — gameplay Academy Numeria.
- `ss3.png` — quest pemecahan masalah.

Jika nama file berubah, perbarui path gambar di `index.html`.

## Deploy GitHub Pages

Pastikan `index.html`, `style.css`, `script.js`, `config.js`, `assets/`, dan `download/` berada di root repository. Tidak ada proses build. Setelah commit dan push, tunggu GitHub Pages selesai deploy lalu lakukan hard refresh (`Ctrl + Shift + R`).
