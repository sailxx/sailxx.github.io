[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · **Українська** · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Фільми під ваш настрій.

[![Жива демо](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![фільми](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Ніякої конструкції](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Теми](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## особливості

- **Фільмотека.** Досліджуйте фільми, серіали TV та аніме. Шукайте, фільтруйте за жанром, періодом часу, країною чи рейтингом і сортуйте результати.
- **Дізнайтеся за настроєм.** Опишіть атмосферу, яку ви шукаєте, і отримайте рекомендації з поясненням, чому вони підходять.
- **Подробиці та постачальники потокового передавання.** Дивіться синопсис, настрій, схожі назви та де дивитися.
- **Особистий список спостереження.** Зберігайте улюблені та назви, щоб переглянути їх пізніше `localStorage`.
- **Мови та теми.** Виберіть англійську або російську та світлу або темну тему.

## Технічний стек

- HTML , CSS і ванільний JavaScript. Працює без кроку збірки або сервера.
- Використання інтерфейсу рідкого скла `backdrop-filter`, без залежностей.
- OMDb API для плакатів і рейтингів IMDb, із знімком `assets/posters.json`.
- Додатковий TMDB API для потокової доступності та актуальної інформації.
- Зіставлення локального настрою на основі словника синонімів і метаданих назви.
- GitHub Pages.

## Жива демо

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Зміна `projectName` в `assets/config.js` щоб перейменувати проект.

бігти `OMDB_KEY=… node scripts/fetch-posters.mjs` щоб отримати плакати та рейтинги. Постачальникам потокового передавання потрібен ключ TMDB API.

Для використання без сторонніх служб плакати зберігаються в `assets/posters/` і рейтинги в `assets/posters.json`. Щоб додати нові заголовки, запустіть `OMDB_KEY=… node scripts/fetch-posters.mjs`, потім `node scripts/localize-posters.mjs` завантажити плакати в репозиторій і `node scripts/update-ratings.mjs` щоб оновити рейтинги з загальнодоступних даних IMDb без ключа API.
