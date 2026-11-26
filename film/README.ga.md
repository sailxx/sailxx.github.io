[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · **Gaeilge** · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Scannáin a mheaitseáil do giúmar.

[![Taispeántas beo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Scannáin](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Gan tógáil](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Téamaí](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Gnéithe

- **Leabharlann scannáin.** Féach ar scannáin, sraith TV, agus anime. Déan cuardach, scagadh de réir seánra, tréimhse ama, tíre, nó rátála, agus sórtáil na torthaí.
- **Faigh amach trí ghiúmar.** Déan cur síos ar an atmaisféar atá uait agus faigh moltaí le míniú ar cad chuige a n-oireann siad.
- **Sonraí agus soláthraithe sruthú.** Féach ar an achoimre, giúmar, teidil cosúla, agus cá háit le féachaint.
- **Liosta faire pearsanta.** Sábháil ceanáin agus teidil chun féachaint orthu níos déanaí ag baint úsáide as `localStorage`.
- **Teangacha agus téamaí.** Roghnaigh Béarla nó Rúisis agus téama éadrom nó dorcha.

## Cruach Teic

- HTML , CSS , agus vanilla JavaScript. Ritheann sé gan chéim tógála nó freastalaí.
- Comhéadan gloine leachtach ag baint úsáide as `backdrop-filter`, gan aon spleáchais.
- OMDb API le haghaidh póstaeir agus rátálacha IMDb, le pictiúr i `assets/posters.json`.
- TMDB API roghnach le haghaidh infhaighteacht srutha agus faisnéis cothrom le dáta.
- Meaitseáil áitiúil bunaithe ar ghiúmar á thiomáint ag foclóir comhchiallach agus meiteashonraí teidil.
- GitHub Pages.

## Taispeántas beo

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Athrú `projectName` isteach `assets/config.js` chun an tionscadal a athainmniú.

Rith `OMDB_KEY=… node scripts/fetch-posters.mjs` póstaeir agus rátálacha a fháil. Tá eochair TMDB API ag teastáil ó sholáthraithe sruthaithe.

Le húsáid gan seirbhísí seachtracha, stóráiltear póstaeir i `assets/posters/` agus rátálacha i `assets/posters.json`. Chun teidil nua a chur leis, rith `OMDB_KEY=… node scripts/fetch-posters.mjs`, ansin `node scripts/localize-posters.mjs` chun póstaeir a íoslódáil chuig an stór agus `node scripts/update-ratings.mjs` chun rátálacha ó shonraí IMDb poiblí a athnuachan gan eochair API.
