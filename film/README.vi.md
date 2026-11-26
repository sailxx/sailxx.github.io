[English](README.md) · [العربية](README.ar.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [Čeština](README.cs.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Ελληνικά](README.el.md) · [Bahasa Indonesia](README.id.md) · [Gaeilge](README.ga.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Polski](README.pl.md) · [Română](README.ro.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Українська](README.uk.md) · [اردو](README.ur.md) · [ئۇيغۇرچە](README.ug.md) · **Tiếng Việt**

<p align="center"><img src="assets/icons/icon-512.png" width="96" alt="NERD CINEMA."></p>

# NERD CINEMA.

Phim phù hợp với tâm trạng của bạn.

[![Bản trình diễn trực tiếp](https://img.shields.io/badge/Live%20Demo-sailxx.github.io%2Ffilm-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=fafaf8&logoColor=white)](https://sailxx.github.io/film/)
![Phim](https://img.shields.io/badge/titles-273-0a0a0a?style=flat-square)
![Không có bản dựng](https://img.shields.io/badge/build-none-0a0a0a?style=flat-square)
![Chủ đề](https://img.shields.io/badge/theme-light%20%2F%20dark-0a0a0a?style=flat-square)

![NERD CINEMA.](docs/screenshot.png)

## Đặc trưng

- **Thư viện phim.** Khám phá phim, sê-ri TV và phim hoạt hình. Tìm kiếm, lọc theo thể loại, khoảng thời gian, quốc gia hoặc xếp hạng và sắp xếp kết quả.
- **Khám phá theo tâm trạng.** Mô tả bầu không khí bạn đang tìm kiếm và nhận các đề xuất kèm theo lời giải thích lý do tại sao chúng phù hợp.
- **Thông tin chi tiết và nhà cung cấp phát trực tuyến.** Xem tóm tắt, tâm trạng, tiêu đề tương tự và nơi để xem.
- **Danh sách theo dõi cá nhân.** Lưu các mục yêu thích và tiêu đề để xem sau bằng cách sử dụng `localStorage`.
- **Ngôn ngữ và chủ đề.** Chọn tiếng Anh hoặc tiếng Nga và chủ đề sáng hoặc tối.

## ngăn xếp công nghệ

- HTML, CSS và JavaScript đơn giản. Chạy mà không cần bước xây dựng hoặc máy chủ.
- Giao diện thủy tinh lỏng sử dụng `backdrop-filter`, không có sự phụ thuộc.
- OMDb API dành cho áp phích và xếp hạng IMDb, với ảnh chụp nhanh trong `assets/posters.json`.
- TMDB API tùy chọn để phát trực tuyến tính khả dụng và thông tin cập nhật.
- Kết hợp dựa trên tâm trạng cục bộ được hỗ trợ bởi từ điển đồng nghĩa và siêu dữ liệu tiêu đề.
- GitHub Pages.

## Bản trình diễn trực tiếp

[sailxx .github.io/film](https://sailxx.github.io/film/)

---

Thay đổi `projectName` TRONG `assets/config.js` để đổi tên dự án.

Chạy `OMDB_KEY=… node scripts/fetch-posters.mjs` để lấy áp phích và xếp hạng. Các nhà cung cấp dịch vụ phát trực tuyến yêu cầu khóa TMDB API.

Để sử dụng mà không cần dịch vụ bên ngoài, áp phích được lưu trữ trong `assets/posters/` và xếp hạng ở `assets/posters.json`. Để thêm tiêu đề mới, hãy chạy `OMDB_KEY=… node scripts/fetch-posters.mjs`, sau đó `node scripts/localize-posters.mjs` để tải áp phích xuống kho lưu trữ và `node scripts/update-ratings.mjs` để làm mới xếp hạng từ dữ liệu IMDb công khai mà không cần khóa API.
