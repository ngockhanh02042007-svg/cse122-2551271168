# cse122-2551271168

Repository lưu trữ các bài thực hành (`ex01` – `ex26`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

### Bài 26 (`ex26/`): Form đăng ký CLB Lập trình Web với Bootstrap
Xây dựng biểu mẫu **“Đăng ký Câu lạc bộ Lập trình Web”** sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)**, CSS tùy chỉnh và JavaScript thuần.
- **Thẻ căn giữa & header màu:** `.card.club-card.shadow-sm.mx-auto` (`max-width: 720px`) với tiêu đề `.bg-success.fg-contrast-success.fw-bold.fs-lg`.
- **Lưới biểu mẫu đáp ứng (`form.row.g-5` & `md:col-6`):** Chia 2 cột đều từ `≥ 768px` cho các trường ngắn (`Họ và tên`, `Mã sinh viên`, `Email`, `Lớp`) và trải rộng `col-12` cho nhóm radio, `textarea`, checkbox và hàng nút.
- **Điều khiển chuẩn Bootstrap 6:** `.form-field`, `<select class="form-control">`, `.radio` xếp ngang với `.d-flex.flex-wrap.gap-7`, `.check`, nút `.btn-solid.theme-secondary` / `.btn-solid.theme-success` và xác thực bằng `data-bs-validate`.
- **Tương tác JavaScript (`js/script.js`):** Chặn tải lại trang, kiểm tra hợp lệ bằng `checkValidity()`, hiển thị kết quả trong `.alert.theme-success` và tự ẩn lại khi bấm **Nhập lại**.
- **Hỗ trợ Dark Mode:** Khai báo biến CSS trong `:root` và chuyển màu tự động qua `@media (prefers-color-scheme: dark)`.

### Bài 25 (`ex25/`): Trang du lịch với Navbar & Grid
Trang chủ giới thiệu địa danh du lịch của **CSE.TLU Travel** dùng Bootstrap 6 (`lg:navbar-expand`, `<dialog class="drawer drawer-end">`, `row g-7`, `md:col-4`, `card h-100 shadow-sm`, hỗ trợ Dark Mode và tối ưu `width`/`height` ảnh).

## Project Structure

```text
cse122-2551271168/
├── .gitignore
├── README.md
├── docs/
│   ├── ex25-preview.png
│   └── ex26-preview.png
├── ex01/ ... ex24/
├── ex25/
│   ├── index.html
│   ├── css/style.css
│   └── images/
└── ex26/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

## Installation & Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/ngockhanh02042007-svg/cse122-2551271168.git
   cd cse122-2551271168
   ```
2. Chạy máy chủ cục bộ cho bài muốn xem (ví dụ `ex26`):
   ```bash
   python -m http.server 8000 --directory ex26
   ```
3. Mở `http://localhost:8000` trên trình duyệt để trải nghiệm biểu mẫu, kiểm tra validation, gửi đăng ký và nhấn **Nhập lại**.

## Preview

### Bài 26 — Form đăng ký CLB Lập trình Web
![Giao diện Bài 26 - Form đăng ký CLB Lập trình Web](docs/ex26-preview.png)

### Bài 25 — CSE.TLU Travel
![Giao diện Bài 25 - CSE.TLU Travel](docs/ex25-preview.png)

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
