[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Polski** · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Filmy dopasowane do Twojego nastroju.

[![Demo na żywo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Filmy](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Brak kompilacji](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Motywy](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Cechy

- **Biblioteka filmowa.** Przeglądaj filmy, serie TV i anime. Wyszukuj, filtruj według gatunku, okresu, kraju lub oceny i sortuj wyniki.
- **Odkrywaj według nastroju.** Opisz atmosferę, której szukasz i uzyskaj rekomendacje z wyjaśnieniem, dlaczego pasują.
- **Szczegóły i dostawcy transmisji strumieniowych.** Zobacz streszczenie, nastrój, podobne tytuły i miejsca, w których możesz obejrzeć.
- **Osobista lista obserwowanych.** Zapisz ulubione i tytuły, aby obejrzeć je później `localStorage`.
- **Języki i motywy.** Wybierz angielski lub rosyjski oraz jasny lub ciemny motyw.

## Stos technologii

- HTML, CSS i waniliowy JavaScript. Działa bez etapu kompilacji lub serwera.
- Używanie interfejsu ciecz-szkło `backdrop-filter`, bez zależności.
- OMDb API dla plakatów i ocen IMDb, ze zrzutem ekranu `assets/posters.json`.
- Opcjonalny TMDB API zapewniający dostępność przesyłania strumieniowego i aktualne informacje.
- Lokalne dopasowywanie oparte na nastroju, obsługiwane przez słownik synonimów i metadane tytułów.
- GitHub Pages.

## Demo na żywo

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Zmiana `projectName` W `assets/config.js` aby zmienić nazwę projektu.

Uruchomić `OMDB_KEY=… node scripts/fetch-posters.mjs` aby pobrać plakaty i oceny. Dostawcy transmisji strumieniowej wymagają klucza TMDB API.

Do użytku bez usług zewnętrznych plakaty są przechowywane w `assets/posters/` i oceny w `assets/posters.json`. Aby dodać nowe tytuły, uruchom `OMDB_KEY=… node scripts/fetch-posters.mjs`, Następnie `node scripts/localize-posters.mjs` aby pobrać plakaty do repozytorium i `node scripts/update-ratings.mjs` aby odświeżyć oceny z publicznych danych IMDb bez klucza API.
