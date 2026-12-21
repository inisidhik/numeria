# Numeria — Landing Page

Landing page Numeria dengan tampilan modern-minimal, dibuat menggunakan HTML, CSS, dan JavaScript murni. Tidak memerlukan React, Vite, Node.js, npm, database, atau proses build.

## Menjalankan secara lokal

1. Ekstrak atau clone repository.
2. Buka folder proyek di VS Code.
3. Buka `index.html` di browser, atau gunakan ekstensi VS Code **Live Server** lalu klik **Go Live**.

## Struktur file

```text
numeria/
├── assets/          # Screenshot asli Numeria
├── download/
│   └── index.html   # Halaman unduhan
├── index.html       # Landing page utama
├── style.css        # Seluruh styling dan responsive layout
├── script.js        # Navigasi mobile dan lightbox galeri
└── README.md
```

## Mengganti screenshot

Ganti file berikut dengan gambar baru menggunakan nama yang sama:

- `assets/ss1.png` — visual pembelajaran grafik SPLDV.
- `assets/ss2.png` — tampilan gameplay Academy Numeria.
- `assets/ss3.png` — contoh surat quest Numeria.

## Mengubah tautan download

Buka `download/index.html`, lalu ubah URL pada atribut `href` tombol `Buka folder unduhan Numeria` ke tautan folder atau halaman unduhan terbaru.

Saat ini tombol diarahkan ke folder Google Drive yang tercantum pada halaman download lama. Pastikan izin berbagi folder Google Drive sudah diatur agar pengunjung dapat mengaksesnya.

## Deploy

Website ini dapat di-host langsung sebagai static site melalui GitHub Pages, Netlify, atau Vercel. Tidak ada perintah build yang diperlukan.
