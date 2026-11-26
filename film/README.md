**English** · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Films to match your mood.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Films](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![No build](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Themes](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Features

- **Film library.** Explore films, TV series, and anime. Search, filter by genre, time period, country, or rating, and sort the results.
- **Discover by mood.** Describe the atmosphere you're looking for and get recommendations with an explanation of why they fit.
- **Details and streaming providers.** See the synopsis, mood, similar titles, and where to watch.
- **Personal watchlist.** Save favorites and titles to watch later using `localStorage`.
- **Languages and themes.** Choose English or Russian and a light or dark theme.

## Tech Stack

- HTML, CSS, and vanilla JavaScript. Runs without a build step or server.
- Liquid-glass interface using `backdrop-filter`, with no dependencies.
- OMDb API for posters and IMDb ratings, with a snapshot in `assets/posters.json`.
- Optional TMDB API for streaming availability and up-to-date information.
- Local mood-based matching powered by a synonym dictionary and title metadata.
- GitHub Pages.

## Live Demo

[sailxx.github.io/film](https://sailxx.github.io/film/)

---

Change `projectName` in `assets/config.js` to rename the project.

Run `OMDB_KEY=… node scripts/fetch-posters.mjs` to fetch posters and ratings. Streaming providers require a TMDB API key.

For use without external services, posters are stored in `assets/posters/` and ratings in `assets/posters.json`. To add new titles, run `OMDB_KEY=… node scripts/fetch-posters.mjs`, then `node scripts/localize-posters.mjs` to download posters to the repository and `node scripts/update-ratings.mjs` to refresh ratings from public IMDb data without an API key.
