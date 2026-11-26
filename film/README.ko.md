[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · **한국어** · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

기분에 맞는 영화.

[![라이브 데모](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![영화](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![빌드 없음](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![테마](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## 특징

- **영화 도서관.** 영화, TV 시리즈, 애니메이션을 살펴보세요. 장르, 기간, 국가 또는 등급별로 검색하고 필터링하고 결과를 정렬합니다.
- **기분으로 찾아보세요.** 원하는 분위기를 설명하고 왜 어울리는지 설명과 함께 추천을 받아보세요.
- **세부정보 및 스트리밍 제공업체.** 시놉시스, 분위기, 비슷한 제목, 시청할 수 있는 곳을 확인하세요.
- **개인 관심 목록.** 나중에 볼 수 있도록 즐겨찾기와 제목을 저장하세요. `localStorage`.
- **언어 및 테마.** 영어 또는 러시아어와 밝은 테마 또는 어두운 테마를 선택하세요.

## 기술 스택

- HTML , CSS 및 바닐라 JavaScript. 빌드 단계나 서버 없이 실행됩니다.
- 액체-유리 인터페이스를 사용하여 `backdrop-filter`, 종속성이 없습니다.
- 포스터 및 IMDb 평가용 OMDb API(스냅샷 포함) `assets/posters.json`.
- 스트리밍 가용성 및 최신 정보를 위한 옵션 TMDB API.
- 동의어 사전 및 제목 메타데이터를 기반으로 하는 지역 분위기 기반 매칭.
- GitHub Pages.

## 라이브 데모

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

변화 `projectName` ~에 `assets/config.js` 프로젝트 이름을 바꾸려면

달리다 `OMDB_KEY=… node scripts/fetch-posters.mjs` 포스터와 평가를 가져옵니다. 스트리밍 공급자에는 TMDB API 키가 필요합니다.

외부 서비스 없이 사용하기 위해 포스터는 `assets/posters/` 및 평가 `assets/posters.json`. 새 제목을 추가하려면 다음을 실행하세요. `OMDB_KEY=… node scripts/fetch-posters.mjs`, 그 다음에 `node scripts/localize-posters.mjs` 포스터를 저장소에 다운로드하고 `node scripts/update-ratings.mjs` API 키 없이 공개 IMDb 데이터에서 등급을 새로 고칩니다.
