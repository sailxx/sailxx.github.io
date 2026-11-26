[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **Čeština** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Filmy podle vaší nálady.

[![Živá ukázka](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Filmy](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Žádná stavba](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Témata](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Vlastnosti

- **Filmotéka.** Prozkoumejte filmy, sérii TV a anime. Hledejte, filtrujte podle žánru, časového období, země nebo hodnocení a seřaďte výsledky.
- **Objevujte podle nálady.** Popište atmosféru, kterou hledáte, a získejte doporučení s vysvětlením, proč se hodí.
- **Podrobnosti a poskytovatelé streamování.** Podívejte se na synopse, náladu, podobné tituly a kde se dívat.
- **Osobní seznam sledovaných.** Uložte si oblíbené položky a tituly, abyste je mohli sledovat později `localStorage`.
- **Jazyky a témata.** Vyberte si angličtinu nebo ruštinu a světlé nebo tmavé téma.

## Tech Stack

- HTML, CSS a vanilkový JavaScript. Běží bez kroku sestavení nebo serveru.
- Použití rozhraní tekuté sklo `backdrop-filter`, bez závislostí.
- OMDb API pro plakáty a hodnocení IMDb se snímkem `assets/posters.json`.
- Volitelné TMDB API pro dostupnost streamování a aktuální informace.
- Lokální porovnávání založené na náladě poháněné synonymickým slovníkem a metadaty názvu.
- GitHub Pages.

## Živá ukázka

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Přeměna `projectName` v `assets/config.js` k přejmenování projektu.

Běh `OMDB_KEY=… node scripts/fetch-posters.mjs` k získání plakátů a hodnocení. Poskytovatelé streamování vyžadují klíč TMDB API.

Pro použití bez externích služeb jsou plakáty uloženy v `assets/posters/` a hodnocení v `assets/posters.json`. Chcete-li přidat nové tituly, spusťte `OMDB_KEY=… node scripts/fetch-posters.mjs`, pak `node scripts/localize-posters.mjs` ke stažení plakátů do úložiště a `node scripts/update-ratings.mjs` pro obnovení hodnocení z veřejných dat IMDb bez klíče API.
