[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · **Română** · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Filme care se potrivesc cu starea ta de spirit.

[![Demo live](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Filme](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Fără construcție](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Teme](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Caracteristici

- **Filmoteca.** Explorați filme, seria TV și anime. Căutați, filtrați după gen, perioadă de timp, țară sau evaluare și sortați rezultatele.
- **Descoperiți după dispoziție.** Descrieți atmosfera pe care o căutați și obțineți recomandări cu o explicație a motivului pentru care se potrivesc.
- **Detalii și furnizori de streaming.** Vedeți sinopsis, starea de spirit, titluri similare și unde să vizionați.
- **Lista personală de urmărire.** Salvați favoritele și titlurile pentru a le viziona mai târziu folosind `localStorage`.
- **Limbi și teme.** Alegeți engleza sau rusă și o temă deschisă sau întunecată.

## Stack de tehnologie

- HTML , CSS și JavaScript vanilla. Rulează fără un pas de construire sau un server.
- Interfață lichid-sticlă folosind `backdrop-filter`, fără dependențe.
- OMDb API pentru postere și evaluări IMDb, cu un instantaneu `assets/posters.json`.
- Opțional TMDB API pentru disponibilitatea în flux și informații actualizate.
- Potrivire locală bazată pe starea de spirit alimentată de un dicționar de sinonime și metadate ale titlului.
- GitHub Pages.

## Demo live

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Schimba `projectName` în `assets/config.js` pentru a redenumi proiectul.

Fugi `OMDB_KEY=… node scripts/fetch-posters.mjs` pentru a prelua afișe și evaluări. Furnizorii de streaming necesită o cheie TMDB API.

Pentru utilizare fără servicii externe, posterele sunt stocate în `assets/posters/` și evaluări în `assets/posters.json`. Pentru a adăuga titluri noi, rulați `OMDB_KEY=… node scripts/fetch-posters.mjs`, apoi `node scripts/localize-posters.mjs` pentru a descărca postere în depozit și `node scripts/update-ratings.mjs` pentru a reîmprospăta evaluările din datele publice IMDb fără o cheie API.
