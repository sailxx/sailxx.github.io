[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · **ئۇيغۇرچە** · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

كەيپىياتىڭىزغا ماس كېلىدىغان فىلىملەر.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Films](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![قۇرۇلۇش يوق](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![باشتېمىلار](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Features

- **كىنو ئامبىرى.** فىلىملەر ، TV يۈرۈشلۈكلىرى ۋە كارتون فىلىملىرى ئۈستىدە ئىزدىنىڭ. ئىزدەش ، ژانىر ، ۋاقىت ، دۆلەت ياكى دەرىجىگە ئاساسەن سۈزۈڭ ۋە نەتىجىنى رەتلەڭ.
- **كەيپىيات ئارقىلىق بايقاش.** ئىزدەۋاتقان كەيپىياتنى تەسۋىرلەپ ، ئۇلارنىڭ نېمە ئۈچۈن ماس كېلىدىغانلىقىنى چۈشەندۈرۈپ تەۋسىيەگە ئېرىشىڭ.
- **تەپسىلاتلار ۋە ئاقما تەمىنلىگۈچىلەر.** قىسقىچە مەزمۇنى ، كەيپىيات ، مۇشۇنىڭغا ئوخشاش ماۋزۇلارنى ۋە قەيەردىن كۆرۈشنى كۆرۈڭ.
- **شەخسىي كۆزىتىش تىزىملىكى.** ياقتۇرىدىغان ۋە ماۋزۇلارنى تېجەپ كېيىن ئىشلىتىڭ `localStorage`.
- **تىل ۋە ئۇسلۇب.** ئىنگلىزچە ياكى رۇسچە ۋە سۇس ياكى قاراڭغۇ تېمىنى تاللاڭ.

## Tech Stack

- HTML ، CSS ۋە ۋانىلا JavaScript. قۇرۇش باسقۇچى ياكى مۇلازىمېتىرسىز ئىجرا بولىدۇ.
- ئىشلىتىۋاتقان سۇيۇق ئەينەك كۆرۈنمە يۈزى `backdrop-filter`, تايىنىشچانلىقى يوق.
- ئېلان ۋە IMDb دەرىجىسى ئۈچۈن OMDb API ، رەسىمگە تارتىلغان `assets/posters.json`.
- تاللاشچانلىقى ۋە ئەڭ يېڭى ئۇچۇرلىرى ئۈچۈن ئىختىيارى TMDB API.
- يەرلىك كەيپىياتنى ئاساس قىلغان ماس قەدەملىك لۇغەت ۋە ماۋزۇ مېتا سانلىق مەلۇماتلىرى ئىشلىتىلگەن.
- GitHub Pages.

## Live Demo

[sailxx .github.io / فىلىم](https://sailxx.github.io/film/)

---

ئۆزگەرتىش `projectName` in `assets/config.js` بۇ تۈرنىڭ نامىنى ئۆزگەرتىش.

ئىجرا `OMDB_KEY=… node scripts/fetch-posters.mjs` ئېلان ۋە باھالارنى ئېلىش. ئاقما تەمىنلىگۈچىلەر TMDB API كۇنۇپكىسىنى تەلەپ قىلىدۇ.

تاشقى مۇلازىمەتسىز ئىشلىتىش ئۈچۈن ، ئېلانلار ساقلىنىدۇ `assets/posters/` and rating in `assets/posters.json`. يېڭى ماۋزۇلارنى قوشۇش ئۈچۈن ئىجرا قىلىڭ `OMDB_KEY=… node scripts/fetch-posters.mjs`, ئاندىن `node scripts/localize-posters.mjs` ئامبارغا ئېلانلارنى چۈشۈرۈش ۋە `node scripts/update-ratings.mjs` ئاممىۋى IMDb سانلىق مەلۇماتلىرىنىڭ دەرىجىسىنى API ئاچقۇچسىز يېڭىلاش.
