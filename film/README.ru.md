[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · **Русский** · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Фильмы под ваше настроение.

[![Живая демонстрация](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Фильмы](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Нет сборки](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Темы](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Функции

- **Фильмотека.** Изучите фильмы, сериалы TV и аниме. Ищите, фильтруйте по жанру, периоду времени, стране или рейтингу и сортируйте результаты.
- **Откройте для себя по настроению.** Опишите атмосферу, которую вы ищете, и получите рекомендации с объяснением того, почему они вам подходят.
- **Подробности и потоковые провайдеры.** Посмотрите синопсис, настроение, похожие названия и где посмотреть.
- **Персональный список наблюдения.** Сохраняйте избранное и названия, чтобы посмотреть их позже, используя `localStorage`.
- **Языки и темы.** Выберите английский или русский и светлую или темную тему.

## Технический стек

- HTML, CSS и ванильный JavaScript. Запускается без этапа сборки или сервера.
- Интерфейс жидкого стекла с использованием `backdrop-filter`, без каких-либо зависимостей.
- OMDb API для постеров и рейтингов IMDb, со снимком в `assets/posters.json`.
- Дополнительный TMDB API для доступности потоковой передачи и актуальной информации.
- Локальное сопоставление на основе настроения на основе словаря синонимов и метаданных заголовков.
- GitHub Pages.

## Живая демонстрация

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Изменять `projectName` в `assets/config.js` переименовать проект.

Бегать `OMDB_KEY=… node scripts/fetch-posters.mjs` для получения плакатов и рейтингов. Поставщикам потоковой передачи требуется ключ TMDB API.

Для использования без внешних сервисов плакаты хранятся в `assets/posters/` и рейтинги в `assets/posters.json`. Чтобы добавить новые заголовки, запустите `OMDB_KEY=… node scripts/fetch-posters.mjs`, затем `node scripts/localize-posters.mjs` скачать постеры в репозиторий и `node scripts/update-ratings.mjs` для обновления рейтингов из общедоступных данных IMDb без ключа API.
