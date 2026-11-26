[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · **Deutsch** · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Filme passend zu Ihrer Stimmung.

[![Live-Demo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Filme](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Kein Build](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Themen](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Merkmale

- **Filmbibliothek.** Entdecken Sie Filme, TV-Serien und Anime. Suchen Sie, filtern Sie nach Genre, Zeitraum, Land oder Bewertung und sortieren Sie die Ergebnisse.
- **Entdecken Sie nach Stimmung.** Beschreiben Sie die Atmosphäre, die Sie suchen, und erhalten Sie Empfehlungen mit einer Begründung, warum sie passen.
- **Details und Streaming-Anbieter.** Sehen Sie sich die Inhaltsangabe, die Stimmung, ähnliche Titel und den Ort zum Ansehen an.
- **Persönliche Merkliste.** Speichern Sie Favoriten und Titel, um sie später anzusehen `localStorage`.
- **Sprachen und Themen.** Wählen Sie Englisch oder Russisch und ein helles oder dunkles Thema.

## Tech-Stack

- HTML , CSS und Vanilla-JavaScript. Läuft ohne Build-Schritt oder Server.
- Verwendung einer Flüssigglas-Schnittstelle `backdrop-filter`, ohne Abhängigkeiten.
- OMDb API für Poster und IMDb-Bewertungen, mit einem Schnappschuss in `assets/posters.json`.
- Optionaler TMDB API für Streaming-Verfügbarkeit und aktuelle Informationen.
- Lokaler, stimmungsbasierter Abgleich, unterstützt durch ein Synonymwörterbuch und Titelmetadaten.
- GitHub Pages.

## Live-Demo

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Ändern `projectName` In `assets/config.js` um das Projekt umzubenennen.

Laufen `OMDB_KEY=… node scripts/fetch-posters.mjs` um Poster und Bewertungen abzurufen. Streaming-Anbieter benötigen einen TMDB API-Schlüssel.

Zur Nutzung ohne externe Dienste werden Plakate in hinterlegt `assets/posters/` und Bewertungen in `assets/posters.json`. Um neue Titel hinzuzufügen, führen Sie aus `OMDB_KEY=… node scripts/fetch-posters.mjs`, Dann `node scripts/localize-posters.mjs` um Poster in das Repository herunterzuladen und `node scripts/update-ratings.mjs` um Bewertungen aus öffentlichen IMDb-Daten ohne API-Schlüssel zu aktualisieren.
