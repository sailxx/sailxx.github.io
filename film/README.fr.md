[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · **Français** · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Des films selon votre humeur.

[![Démo en direct](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Films](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Aucune construction](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Thèmes](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Caractéristiques

- **Cinémathèque.** Explorez les films, la série TV et les dessins animés. Recherchez, filtrez par genre, période, pays ou classement et triez les résultats.
- **Découvrez par humeur.** Décrivez l'atmosphère que vous recherchez et obtenez des recommandations expliquant pourquoi elles vous conviennent.
- **Détails et fournisseurs de streaming.** Consultez le synopsis, l’ambiance, les titres similaires et où regarder.
- **Liste de surveillance personnelle.** Enregistrez les favoris et les titres pour les regarder plus tard en utilisant `localStorage`.
- **Langues et thèmes.** Choisissez l'anglais ou le russe et un thème clair ou sombre.

## Pile technologique

- HTML , CSS et JavaScript vanille. S'exécute sans étape de build ni serveur.
- Interface en verre liquide utilisant `backdrop-filter`, sans dépendances.
- OMDb API pour les affiches et les évaluations IMDb, avec un instantané dans `assets/posters.json`.
- TMDB API en option pour la disponibilité du streaming et des informations à jour.
- Correspondance basée sur l'humeur locale, alimentée par un dictionnaire de synonymes et des métadonnées de titre.
- GitHub Pages.

## Démo en direct

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Changement `projectName` dans `assets/config.js` pour renommer le projet.

Courir `OMDB_KEY=… node scripts/fetch-posters.mjs` pour récupérer des affiches et des notes. Les fournisseurs de streaming nécessitent une clé TMDB API.

Pour une utilisation sans services externes, les affiches sont stockées dans `assets/posters/` et les notes dans `assets/posters.json`. Pour ajouter de nouveaux titres, exécutez `OMDB_KEY=… node scripts/fetch-posters.mjs`, alors `node scripts/localize-posters.mjs` pour télécharger des affiches dans le référentiel et `node scripts/update-ratings.mjs` pour actualiser les notes à partir des données publiques IMDb sans clé API.
