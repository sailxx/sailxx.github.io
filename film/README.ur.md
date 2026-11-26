[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · **اردو** · [ئۇيغۇرچە](README.ug.md) · [Tiếng Việt](README.vi.md)

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

آپ کے مزاج سے مطابقت رکھنے والی فلمیں۔

[![لائیو ڈیمو](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![فلمیں](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![کوئی تعمیر نہیں۔](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![تھیمز](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## خصوصیات

- **فلم لائبریری۔** فلمیں، TV سیریز، اور anime دریافت کریں۔ تلاش کریں، صنف، وقت کی مدت، ملک، یا درجہ بندی کے لحاظ سے فلٹر کریں، اور نتائج کو ترتیب دیں۔
- **مزاج کے مطابق دریافت کریں۔** اس ماحول کی وضاحت کریں جس کی آپ تلاش کر رہے ہیں اور اس کی وضاحت کے ساتھ سفارشات حاصل کریں کہ وہ کیوں فٹ ہیں۔
- **تفصیلات اور سلسلہ بندی فراہم کرنے والے۔** خلاصہ، مزاج، ملتے جلتے عنوانات، اور کہاں دیکھنا ہے۔
- **ذاتی واچ لسٹ۔** بعد میں دیکھنے کے لیے پسندیدہ اور عنوانات کو محفوظ کریں۔ `localStorage`.
- **زبانیں اور تھیمز۔** انگریزی یا روسی اور ہلکی یا تاریک تھیم کا انتخاب کریں۔

## ٹیک اسٹیک

- HTML، CSS، اور ونیلا JavaScript۔ تعمیراتی قدم یا سرور کے بغیر چلتا ہے۔
- مائع گلاس انٹرفیس کا استعمال کرتے ہوئے `backdrop-filter`, بغیر کسی انحصار کے۔
- پوسٹرز اور IMDb ریٹنگز کے لیے OMDb API، اسنیپ شاٹ کے ساتھ `assets/posters.json`.
- سٹریمنگ کی دستیابی اور تازہ ترین معلومات کے لیے اختیاری TMDB API۔
- مقامی موڈ پر مبنی مماثلت ایک مترادف لغت اور ٹائٹل میٹا ڈیٹا کے ذریعے تقویت یافتہ ہے۔
- GitHub Pages.

## لائیو ڈیمو

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

تبدیلی `projectName` میں `assets/config.js` پروجیکٹ کا نام تبدیل کرنے کے لیے۔

دوڑو `OMDB_KEY=… node scripts/fetch-posters.mjs` پوسٹرز اور ریٹنگز حاصل کرنے کے لیے۔ سٹریمنگ فراہم کرنے والوں کو TMDB API کلید کی ضرورت ہوتی ہے۔

بیرونی خدمات کے بغیر استعمال کے لیے، پوسٹرز کو اندر رکھا جاتا ہے۔ `assets/posters/` اور درجہ بندی میں `assets/posters.json`. نئے عنوانات شامل کرنے کے لیے، چلائیں۔ `OMDB_KEY=… node scripts/fetch-posters.mjs`, پھر `node scripts/localize-posters.mjs` مخزن میں پوسٹرز ڈاؤن لوڈ کرنے کے لیے اور `node scripts/update-ratings.mjs` API کلید کے بغیر عوامی IMDb ڈیٹا سے ریٹنگز کو تازہ کرنے کے لیے۔
