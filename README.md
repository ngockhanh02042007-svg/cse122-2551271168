# cse122-2551271168

Repository lưu trữ các bài thực hành (`ex01` – `ex29`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

### Bài 29 (`ex29/`): Bảng dữ liệu sinh viên & Phân trang
Xây dựng giao diện **“Bảng kết quả học tập”** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh và ES Module tương tác:
- **Khung thẻ & thanh tiêu đề:** Nền trang `.bg-1`, nội dung trong `.container > .card.shadow-sm > .card-body.p-7`, hàng tiêu đề `.d-flex.justify-content-between.align-items-center.mb-5` gồm `h4.fw-bold.mb-0` và huy hiệu `.badge.badge-lg.theme-primary` (“Học kỳ 2 - 2026”).
- **Bảng dữ liệu đáp ứng:** `.table-responsive > table.table.table-striped.table-hover.align-middle`, đầu bảng `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`), hiển thị 5 sinh viên kèm huy hiệu `.badge.theme-success` (“Đạt”) và `.badge.theme-warning` (“Thi lại”).
- **Phân trang tương tác (`ul.pagination.justify-content-center.mb-0`):** Đầy đủ nút `Trước`, `1`, `2`, `3`, `Sau` cùng `<script type="module">` tách hàm đặt tên (`updateNavButton`, `setActivePage`, `handlePaginationClick`) cập nhật trạng thái `.active`, `aria-current="page"` và `.disabled` khi chuyển trang.
- **CSS tùy chỉnh (`css/style.css`):** Khai báo biến màu trong `:root` (có màu nền mặc định ở chế độ sáng), trạng thái `:focus-visible`, `@media (max-width: 767.98px)` cho màn hình nhỏ và `@media (prefers-color-scheme: dark)` không dùng `!important`.

### Các bài gần đây khác
- **Bài 28 (`ex28/`):** Trình chiếu ảnh Carousel (`scroll-snap`) & Nav Pills / Tabs với Bootstrap 6.
- **Bài 27 (`ex27/`):** Trang Danh lam thắng cảnh với Card, Dialog (`<dialog id="md">`) và Accordion (`<details name="ac">`).
- **Bài 26 (`ex26/`):** Form đăng ký CLB Lập trình Web với Bootstrap 6 và xác thực JS.
- **Bài 25 (`ex25/`):** Trang du lịch **CSE.TLU Travel** với Navbar Drawer và Grid 12 cột.

## Project Structure

```text
cse122-2551271168/
├── .gitignore
├── README.md
├── ex01/ ... ex28/
└── ex29/
    ├── index.html
    └── css/
        └── style.css
```

## Installation & Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/ngockhanh02042007-svg/cse122-2551271168.git
   cd cse122-2551271168
   ```
2. Chạy máy chủ cục bộ cho bài muốn xem (ví dụ `ex29`):
   ```bash
   python -m http.server 8000 --directory ex29
   ```
3. Truy cập `http://localhost:8000` trên trình duyệt (Chrome/Edge) để xem bảng kết quả học tập, thử chuyển trang `1`/`2`/`3`/`Trước`/`Sau` và thu hẹp cửa sổ xuống `375px` để kiểm tra cuộn ngang của `.table-responsive`.

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
