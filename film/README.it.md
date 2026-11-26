[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · **Italiano** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Film adatti al tuo umore.

[![Dimostrazione dal vivo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Film](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Nessuna costruzione](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Temi](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Caratteristiche

- **Cineteca.** Esplora film, serie TV e anime. Cerca, filtra per genere, periodo di tempo, paese o valutazione e ordina i risultati.
- **Scopri per umore.** Descrivi l'atmosfera che stai cercando e ottieni consigli con una spiegazione del motivo per cui sono adatti.
- **Dettagli e fornitori di streaming.** Guarda la sinossi, l'atmosfera, i titoli simili e dove guardarli.
- **Lista di controllo personale.** Salva preferiti e titoli da guardare in seguito utilizzando `localStorage`.
- **Lingue e temi.** Scegli inglese o russo e un tema chiaro o scuro.

## Pila tecnologica

- HTML, CSS e JavaScript vaniglia. Funziona senza una fase di creazione o un server.
- Utilizzo dell'interfaccia vetro liquido `backdrop-filter`, senza dipendenze.
- OMDb API per poster e valutazioni IMDb, con un'istantanea in `assets/posters.json`.
- TMDB API opzionale per disponibilità di streaming e informazioni aggiornate.
- Corrispondenza locale basata sull'umore fornita da un dizionario dei sinonimi e metadati dei titoli.
- GitHub Pages.

## Dimostrazione dal vivo

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Modifica `projectName` In `assets/config.js` per rinominare il progetto.

Correre `OMDB_KEY=… node scripts/fetch-posters.mjs` per recuperare poster e valutazioni. I provider di streaming richiedono una chiave TMDB API.

Per l'utilizzo senza servizi esterni, i poster vengono archiviati in `assets/posters/` e valutazioni in `assets/posters.json`. Per aggiungere nuovi titoli, esegui `OMDB_KEY=… node scripts/fetch-posters.mjs`, Poi `node scripts/localize-posters.mjs` per scaricare i poster nel repository e `node scripts/update-ratings.mjs` per aggiornare le valutazioni dai dati pubblici IMDb senza una chiave API.
