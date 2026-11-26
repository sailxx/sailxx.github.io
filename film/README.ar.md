[English](README.md) · **العربية** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

أفلام تناسب حالتك المزاجية.

[![العرض المباشر](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![أفلام](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![لا بناء](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![المواضيع](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## سمات

- **مكتبة الأفلام.** استكشف الأفلام وسلسلة TV والأنيمي. ابحث، وقم بالتصفية حسب النوع، أو الفترة الزمنية، أو البلد، أو التصنيف، وقم بفرز النتائج.
- **اكتشف حسب الحالة المزاجية.** قم بوصف الجو الذي تبحث عنه واحصل على توصيات مع توضيح سبب ملاءمتها.
- **التفاصيل ومقدمي البث.** شاهد الملخص والمزاج والعناوين المشابهة ومكان المشاهدة.
- **قائمة المراقبة الشخصية.** احفظ المفضلة والعناوين لمشاهدتها لاحقًا باستخدامها `localStorage`.
- **اللغات والمواضيع.** اختر اللغة الإنجليزية أو الروسية وموضوعًا فاتحًا أو داكنًا.

## مكدس التكنولوجيا

- HTML و CSS وجافا سكريبت الفانيليا. يعمل بدون خطوة بناء أو خادم.
- واجهة الزجاج السائل باستخدام `backdrop-filter`, مع عدم وجود تبعيات.
- OMDb API للملصقات وتقييمات IMDb، مع لقطة في `assets/posters.json`.
- اختياري TMDB API لتوافر البث والمعلومات الحديثة.
- المطابقة المحلية القائمة على الحالة المزاجية مدعومة بقاموس المرادفات وبيانات تعريف العنوان.
- GitHub Pages.

## العرض المباشر

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

يتغير `projectName` في `assets/config.js` لإعادة تسمية المشروع.

يجري `OMDB_KEY=… node scripts/fetch-posters.mjs` لجلب الملصقات والتقييمات. يتطلب موفرو البث مفتاح TMDB API.

للاستخدام بدون خدمات خارجية، يتم تخزين الملصقات في `assets/posters/` والتقييمات في `assets/posters.json`. لإضافة عناوين جديدة، قم بتشغيل `OMDB_KEY=… node scripts/fetch-posters.mjs`, ثم `node scripts/localize-posters.mjs` لتنزيل الملصقات إلى المستودع و `node scripts/update-ratings.mjs` لتحديث التقييمات من بيانات IMDb العامة بدون مفتاح API.
