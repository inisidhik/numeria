# Panduan update Numeria

1. Ekstrak ZIP.
2. Salin seluruh isi folder `numeria-main` ke root repository lokal `numeria` (bukan folder `numeria-main`-nya).
3. Timpa file yang sama. Pertahankan folder `.git` lokal.
4. Pastikan struktur root berisi `index.html`, `style.css`, `script.js`, `config.js`, `assets/`, dan `download/`.
5. Buka website secara lokal melalui browser atau Live Server.
6. Di GitHub Desktop, periksa perubahan, commit, lalu push ke branch kerja.

## Commit message yang disarankan

`refactor: organize landing page code for maintainability`

## Catatan

- URL unduhan platform dikelola di `config.js`.
- Styling landing page berada di `style.css`.
- Interaksi landing page berada di `script.js`.
- Styling dan script halaman download dipisahkan di folder `download/`.
- Jangan menghapus `.git` saat menyalin file ke repository lokal.
