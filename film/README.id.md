[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · **Bahasa Indonesia** · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Film yang sesuai dengan suasana hati Anda.

[![Demo Langsung](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Film](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Tidak ada pembangunan](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Tema](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Fitur

- **Perpustakaan film.** Jelajahi film, serial TV, dan anime. Cari, filter berdasarkan genre, periode waktu, negara, atau peringkat, dan urutkan hasilnya.
- **Temukan berdasarkan suasana hati.** Jelaskan suasana yang Anda cari dan dapatkan rekomendasi beserta penjelasan mengapa cocok.
- **Detail dan penyedia streaming.** Lihat sinopsis, mood, judul serupa, dan tempat menontonnya.
- **Daftar pantauan pribadi.** Simpan favorit dan judul untuk ditonton nanti `localStorage`.
- **Bahasa dan tema.** Pilih bahasa Inggris atau Rusia dan tema terang atau gelap.

## Tumpukan Teknologi

- HTML , CSS , dan JavaScript vanila. Berjalan tanpa langkah build atau server.
- Antarmuka kaca cair menggunakan `backdrop-filter`, tanpa ketergantungan.
- OMDb API untuk poster dan peringkat IMDb, dengan cuplikan di `assets/posters.json`.
- TMDB API opsional untuk ketersediaan streaming dan informasi terkini.
- Pencocokan berbasis suasana hati lokal didukung oleh kamus sinonim dan metadata judul.
- GitHub Pages.

## Demo Langsung

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Mengubah `projectName` di dalam `assets/config.js` untuk mengganti nama proyek.

Berlari `OMDB_KEY=… node scripts/fetch-posters.mjs` untuk mengambil poster dan peringkat. Penyedia streaming memerlukan kunci TMDB API.

Untuk digunakan tanpa layanan eksternal, poster disimpan di `assets/posters/` dan peringkat di `assets/posters.json`. Untuk menambahkan judul baru, jalankan `OMDB_KEY=… node scripts/fetch-posters.mjs`, Kemudian `node scripts/localize-posters.mjs` untuk mengunduh poster ke repositori dan `node scripts/update-ratings.mjs` untuk menyegarkan peringkat dari data IMDb publik tanpa kunci API.
