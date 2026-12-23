# cse122-2551271168

Repository lưu trữ các bài thực hành (`ex01` – `ex28`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

### Bài 28 (`ex28/`): Trình chiếu ảnh Carousel & Tabs
Xây dựng trang **“Khám phá điểm đến”** kết hợp **Carousel** (`scroll-snap`) và **Nav Pills / Tab Content** bằng **Bootstrap 6 (`6.0.0-alpha.2`)**:
- **Bố cục trang:** Nền `.bg-1`, vùng nội dung `.container` giới hạn `max-width: 900px`, tiêu đề `h1.text-center.fg-primary.fw-bold`.
- **Trình chiếu ảnh (`#trinh.carousel.carousel-overlay.slide`):** 3 slide (`Vịnh Hạ Long`, `Hang Sơn Đoòng`, `Thác Bản Giốc`), ảnh cao `360px` (`object-fit: cover`, khai báo đủ `width`, `height`, `alt`), hộp chú thích nền đen mờ 50% dựng bằng tiện ích Bootstrap 6, hàng điều khiển `.carousel-overlay-controls` gồm nút Trước/Tiếp và 3 chỉ mục `.carousel-indicators`.
- **Thanh chuyển đổi 3 Tab (`ul.nav.nav-pills` + `.tab-content`):** Căn giữa bằng `div.d-flex.justify-content-center.mt-9`, chuyển mượt giữa 3 tab **Giới thiệu (`#t1`)**, **Lịch trình (`#t2`)** và **Chi phí (`#t3`)** dùng `data-bs-toggle="tab"`.
- **CSS tùy chỉnh (`css/style.css`):** Dùng biến trong `:root`, bổ sung `@media (max-width: 767.98px)` cho màn hình nhỏ và `@media (prefers-color-scheme: dark)` cho giao diện tối.

### Các bài gần đây khác
- **Bài 27 (`ex27/`):** Trang Danh lam thắng cảnh với Card, Dialog (`<dialog id="md">`) và Accordion (`<details name="ac">`).
- **Bài 26 (`ex26/`):** Form đăng ký CLB Lập trình Web với Bootstrap 6 (`form.row.g-5`, `md:col-6`, `.form-field`, `.radio`, `.check`, `data-bs-validate`, xử lý submit/reset bằng JS).
- **Bài 25 (`ex25/`):** Trang du lịch **CSE.TLU Travel** với Navbar Drawer (`lg:navbar-expand`), Hero Banner và lưới 12 cột (`row g-7`, `md:col-4`).

## Project Structure

```text
cse122-2551271168/
├── .gitignore
├── README.md
├── ex01/ ... ex24/
├── ex25/
├── ex26/
├── ex27/
└── ex28/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 2-son-doong.jpg
        └── 3-thac-ban-gioc.jpg
```

## Installation & Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/ngockhanh02042007-svg/cse122-2551271168.git
   cd cse122-2551271168
   ```
2. Chạy máy chủ cục bộ cho bài muốn xem (ví dụ `ex28`):
   ```bash
   python -m http.server 8000 --directory ex28
   ```
3. Truy cập `http://localhost:8000` trên trình duyệt (Chrome/Edge) để xem trình chiếu ảnh Carousel và chuyển đổi giữa 3 tab thông tin.

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
