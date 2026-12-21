# Numeria Landing Page (HTML, CSS, JavaScript)

## Cara memasang ke repository GitHub Pages

1. Ekstrak ZIP ini.
2. Buka folder `numeria-main` hasil ekstrak.
3. Salin **isi folder** `numeria-main` (bukan folder `numeria-main`-nya) ke root repository GitHub `numeria`.
4. Pastikan `index.html`, `style.css`, `script.js`, `assets/`, dan `download/` berada sejajar di root repository.
5. Commit dan push melalui GitHub Desktop.
6. Setelah GitHub Pages selesai deploy, lakukan hard refresh dengan `Ctrl + Shift + R`.

## Struktur wajib

```text
numeria/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── ss1.png
│   ├── ss2.png
│   └── ss3.png
└── download/
    └── index.html
```

Jangan letakkan file-file tersebut di dalam folder bersarang seperti `numeria/numeria-main/`.

## Teknologi

Website menggunakan HTML5, CSS3, dan JavaScript murni. Tidak memerlukan Node.js, npm, Vite, atau proses build. Bisa dibuka langsung dengan browser atau melalui GitHub Pages.

## Catatan download

Halaman `download/index.html` mengarahkan pengguna ke folder Google Drive Numeria yang dikonfigurasi pada file tersebut. Pastikan folder Google Drive memiliki akses yang sesuai.
