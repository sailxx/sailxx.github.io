[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · **Español** · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Películas que se adaptan a tu estado de ánimo.

[![Demostración en vivo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Películas](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Sin construcción](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Temas](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Características

- **Filmoteca.** Explora películas, series TV y anime. Busque, filtre por género, período de tiempo, país o clasificación y ordene los resultados.
- **Descubre por estado de ánimo.** Describe el ambiente que buscas y obtén recomendaciones con una explicación de por qué encajan.
- **Detalles y proveedores de streaming.** Vea la sinopsis, el estado de ánimo, títulos similares y dónde verlos.
- **Lista de vigilancia personal.** Guarde favoritos y títulos para verlos más tarde usando `localStorage`.
- **Idiomas y temas.** Elija inglés o ruso y un tema claro u oscuro.

## Pila de tecnología

- HTML, CSS y JavaScript básico. Se ejecuta sin paso de compilación ni servidor.
- Interfaz de vidrio líquido usando `backdrop-filter`, sin dependencias.
- OMDb API para carteles y clasificaciones de IMDb, con una instantánea en `assets/posters.json`.
- TMDB API opcional para disponibilidad de transmisión e información actualizada.
- Coincidencia local basada en el estado de ánimo impulsada por un diccionario de sinónimos y metadatos de títulos.
- GitHub Pages.

## Demostración en vivo

[sailxx.github.io/film](https://sailxx.github.io/film/)

---

Cambiar `projectName` en `assets/config.js` para cambiar el nombre del proyecto.

Correr `OMDB_KEY=… node scripts/fetch-posters.mjs` para buscar carteles y calificaciones. Los proveedores de streaming requieren una clave TMDB API.

Para su uso sin servicios externos, los carteles se almacenan en `assets/posters/` y calificaciones en `assets/posters.json`. Para agregar nuevos títulos, ejecute `OMDB_KEY=… node scripts/fetch-posters.mjs`, entonces `node scripts/localize-posters.mjs` descargar carteles al repositorio y `node scripts/update-ratings.mjs` para actualizar calificaciones de datos públicos de IMDb sin una clave API.
