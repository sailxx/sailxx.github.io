[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · **日本語** · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

気分に合わせて映画を。

[![ライブデモ](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![映画](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![ビルドなし](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![テーマ](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## 特徴

- **映画ライブラリー。** 映画、TV シリーズ、アニメを探索します。ジャンル、期間、国、または評価で検索、フィルタリングし、結果を並べ替えます。
- **気分によって発見してください。** あなたが探している雰囲気を説明し、なぜそれが合うのかの説明とともに推奨事項を入手してください。
- **詳細とストリーミングプロバイダー。** あらすじ、雰囲気、類似タイトル、どこで視聴できるかを確認してください。
- **個人的なウォッチリスト。** お気に入りやタイトルを保存して後で見ることができます。 `localStorage`.
- **言語とテーマ。** 英語またはロシア語、明るいテーマまたは暗いテーマを選択してください。

## 技術スタック

- HTML 、 CSS 、およびバニラ JavaScript。ビルドステップまたはサーバーなしで実行されます。
- 液体ガラスインターフェースを使用 `backdrop-filter`, 依存関係はありません。
- ポスターおよび IMDb 評価用の OMDb API、スナップショット付き `assets/posters.json`.
- ストリーミングの可用性と最新情報を入手するには、オプションの TMDB API。
- 同義語辞書とタイトルのメタデータを活用した、ローカルなムードベースのマッチング。
- GitHub Pages.

## ライブデモ

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

変化 `projectName` で `assets/config.js` プロジェクトの名前を変更します。

走る `OMDB_KEY=… node scripts/fetch-posters.mjs` ポスターと評価を取得します。ストリーミングプロバイダーには、TMDB API キーが必要です。

外部サービスなしで使用する場合、ポスターは次の場所に保存されます。 `assets/posters/` と評価 `assets/posters.json`。新しいタイトルを追加するには、次を実行します。 `OMDB_KEY=… node scripts/fetch-posters.mjs`, それから `node scripts/localize-posters.mjs` ポスターをリポジトリにダウンロードし、 `node scripts/update-ratings.mjs` API キーを使用せずに公開 IMDb データから評価を更新します。
