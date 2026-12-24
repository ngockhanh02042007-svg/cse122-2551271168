# cse122-2551271168

Repository lưu trữ trọn bộ 30 bài thực hành (`ex01` – `ex30`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

### Bài 30 (`ex30/`): Bảng điều khiển quản trị Admin Dashboard
Xây dựng giao diện quản trị **“CSE.TLU Admin — Bảng điều khiển học phần Web”** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh:
- **Khung toàn màn hình:** Nền `.bg-1`, bố cục `.container-fluid.px-0 > .row.g-0.min-vh-100` không khe hở giữa thanh bên và vùng nội dung chính.
- **Thanh bên trái (`aside.sidebar.bg-inverse.fg-white.p-5`):** Rộng cố định `230px` trên desktop, tiêu đề `CSE.TLU Admin` và menu dọc 4 mục (`Tổng quan` đang chọn `.active.bg-primary.fg-white.rounded`, cùng `Sinh viên`, `Bài tập`, `Báo cáo` chữ trắng mờ `.fg-white.fg-opacity-50`).
- **4 thẻ chỉ số KPI (`row.g-5.mb-7`, `md:col-3`):** Hiển thị *Sinh viên (128 – 80%)*, *Đã nộp (96 – 75%)*, *Chưa nộp (32 – 25%)* và *Điểm TB (7.8 – 78%)* kèm thanh tiến độ cao `6px` (`--bs-progress-height: 6px`).
- **Khối Tiến độ theo chương (`.card.shadow-sm.border-0` + `ul.list-group.list-group-flush`):** 4 dòng tiến độ Chương 1–4 với huy hiệu `.badge.theme-*` căn phải.
- **CSS tùy chỉnh (`css/style.css`):** Dùng biến CSS trong `:root` (có màu nền mặc định ở chế độ sáng), trạng thái `:focus-visible`, `@media (max-width: 767.98px)` xếp chồng gọn trên điện thoại và `@media (prefers-color-scheme: dark)` không dùng `!important`.

### Các bài tiêu biểu khác
- **Bài 13 (`ex13/`):** Đồng hồ số điện tử thời gian thực (`setInterval`) hiển thị 6 chữ số `images/00.gif`–`09.gif` và 2 dấu hai chấm `images/haicham.gif` trên nền `#000000`, kèm lời chào theo giờ hệ thống (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`) chữ `#c62828` nền `#ffffff`. *(Lưu ý: dùng `ex13/index.html` thay cho `bai13.html` theo đúng quy chuẩn nộp bài.)*
- **Bài 29 (`ex29/`):** Bảng kết quả học tập đáp ứng (`.table-responsive`, `thead[data-bs-theme="dark"]`, badges) & phân trang tương tác.
- **Bài 28 (`ex28/`):** Trình chiếu ảnh Carousel (`scroll-snap`) & Nav Pills / Tabs.
- **Bài 27 (`ex27/`):** Trang Danh lam thắng cảnh với Card, Dialog (`<dialog id="md">`) và Accordion (`<details name="ac">`).
- **Bài 26 (`ex26/`):** Form đăng ký CLB Lập trình Web với Bootstrap 6 và xác thực JS.
- **Bài 25 (`ex25/`):** Trang du lịch **CSE.TLU Travel** với Navbar Drawer và Grid 12 cột.

## Project Structure

```text
cse122-2551271168/
├── .gitignore
├── README.md
├── ex01/ ... ex29/
└── ex30/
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
2. Chạy máy chủ cục bộ cho bài muốn xem (ví dụ `ex30`):
   ```bash
   python -m http.server 8000 --directory ex30
   ```
3. Truy cập `http://localhost:8000` trên trình duyệt (Chrome/Edge) để xem giao diện Admin Dashboard trên desktop và kiểm tra bố cục responsive khi thu hẹp dưới `768px`.

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
