[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

適合您心情的電影。

[![現場演示](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![電影](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![沒有構建](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![主題](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## 特徵

- **電影圖書館。** 探索電影、TV 系列和動漫。搜尋、按類型、時間段、國家/地區或評級進行過濾，並對結果進行排序。
- **透過心情發現。** 描述您正在尋找的氛圍並獲得建議並解釋其適合的原因。
- **詳細資訊和串流媒體提供者。** 查看概要、情緒、類似標題以及觀看地點。
- **個人觀察列表。** 保存收藏夾和標題以供以後觀看 `localStorage`.
- **語言和主題。** 選擇英語或俄語以及淺色或深色主題。

## 技術堆疊

- HTML 、 CSS 和普通 JavaScript。無需建置步驟或伺服器即可運行。
- 液體-玻璃介面使用 `backdrop-filter`, 沒有依賴性。
- OMDb API 用於海報和 IMDb 評級，快照位於 `assets/posters.json`.
- 可選 TMDB API 用於串流媒體可用性和最新資訊。
- 由同義詞詞典和標題元資料提供支援的基於本地情緒的匹配。
- GitHub Pages.

## 現場演示

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

改變 `projectName` 在 `assets/config.js` 重新命名該項目。

跑步 `OMDB_KEY=… node scripts/fetch-posters.mjs` 獲取海報和評級。串流媒體提供者需要 TMDB API 金鑰。

為了在沒有外部服務的情況下使用，海報存放在 `assets/posters/` 和評級 `assets/posters.json`。若要新增標題，請運行 `OMDB_KEY=… node scripts/fetch-posters.mjs`, 然後 `node scripts/localize-posters.mjs` 將海報下載到儲存庫並 `node scripts/update-ratings.mjs` 無需 API 金鑰即可刷新公共 IMDb 資料的評級。
