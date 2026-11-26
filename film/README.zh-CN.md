[English](README.md) · [العربية](README.ar.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

适合您心情的电影。

[![现场演示](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![电影](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![没有构建](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![主题](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## 特征

- **电影图书馆。** 探索电影、TV 系列和动漫。搜索、按类型、时间段、国家/地区或评级进行过滤，并对结果进行排序。
- **通过心情发现。** 描述您正在寻找的氛围并获得建议并解释其适合的原因。
- **详细信息和流媒体提供商。** 查看概要、情绪、类似标题以及观看地点。
- **个人观察列表。** 保存收藏夹和标题以供以后观看 `localStorage`.
- **语言和主题。** 选择英语或俄语以及浅色或深色主题。

## 技术堆栈

- HTML 、 CSS 和普通 JavaScript。无需构建步骤或服务器即可运行。
- 液体-玻璃界面使用 `backdrop-filter`, 没有依赖性。
- OMDb API 用于海报和 IMDb 评级，快照位于 `assets/posters.json`.
- 可选 TMDB API 用于流媒体可用性和最新信息。
- 由同义词词典和标题元数据提供支持的基于本地情绪的匹配。
- GitHub Pages.

## 现场演示

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

改变 `projectName` 在 `assets/config.js` 重命名该项目。

跑步 `OMDB_KEY=… node scripts/fetch-posters.mjs` 获取海报和评级。流媒体提供商需要 TMDB API 密钥。

为了在没有外部服务的情况下使用，海报存储在 `assets/posters/` 和评级 `assets/posters.json`。要添加新标题，请运行 `OMDB_KEY=… node scripts/fetch-posters.mjs`, 然后 `node scripts/localize-posters.mjs` 将海报下载到存储库并 `node scripts/update-ratings.mjs` 无需 API 密钥即可刷新公共 IMDb 数据的评级。
