# cse122-2551271168

Repository lưu trữ các bài thực hành (`ex01` – `ex27`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

### Bài 27 (`ex27/`): Trang sản phẩm du lịch với Card, Modal & Accordion
Xây dựng trang **“Danh lam thắng cảnh”** kết hợp 3 thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**:
- **Lưới 3 thẻ địa danh (`row g-7`, `sm:col-6 lg:col-4`):** Hiển thị 1 cột trên điện thoại, 2 cột từ `≥ 576px` và 3 cột bằng nhau từ `≥ 1024px`. Mỗi thẻ `.card.h-100.shadow-sm` có ảnh `.card-img-top` cao `175px` (`object-fit: cover`, khai báo đủ `width`, `height`, `alt`), tiêu đề, mô tả mờ `.fg-3` và nút `.btn-solid.theme-danger.mt-auto.w-100` căn đáy.
- **Hộp thoại chi tiết (`<dialog class="dialog" id="md">`):** Mở bằng `data-bs-toggle="dialog"` / `data-bs-target="#md"`, lắng nghe sự kiện `show.bs.dialog` trong `<script type="module">` với hàm tách biệt (`updateDialogContent`, `handleDialogShow`) để cập nhật `#mdTitle` và `#mdBody` từ `data-title` / `data-info`.
- **Accordion không cần JS (`div.accordion.theme-primary#ac`):** Sử dụng `<details class="accordion-item" name="ac">` kèm `summary.accordion-header` và `svg.accordion-icon`, tự động đóng mục còn lại khi mở mục mới.
- **CSS tùy chỉnh (`css/style.css`):** Khai báo biến trong `:root`, bổ sung `@media (max-width: 767.98px)` cho màn hình nhỏ và `@media (prefers-color-scheme: dark)` cho giao diện tối.

### Các bài gần đây khác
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
└── ex27/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 2-son-doong.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg
```

## Installation & Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/ngockhanh02042007-svg/cse122-2551271168.git
   cd cse122-2551271168
   ```
2. Chạy máy chủ cục bộ cho bài muốn xem (ví dụ `ex27`):
   ```bash
   python -m http.server 8000 --directory ex27
   ```
3. Truy cập `http://localhost:8000` trên trình duyệt (Chrome/Edge) để xem lưới Card, bấm **Chi tiết** mở hộp thoại `<dialog>` và đóng/mở các mục Accordion.

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
