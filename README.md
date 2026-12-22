# cse122-2551271168

Repository lưu trữ các bài thực hành (`ex01` – `ex25`) môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy Lợi (CSE.TLU).

## Description

Bài mới nhất trong thư mục `ex25/` là **Bài 25: Trang du lịch với Navbar & Grid**, xây dựng trang chủ giới thiệu các địa danh nổi bật của **CSE.TLU Travel** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp CSS tùy chỉnh.

### Điểm nổi bật kỹ thuật (`ex25`)
- **Navbar đáp ứng dạng Drawer (`lg:navbar-expand`):** Hiển thị menu ngang trên màn hình `≥ 1024px`, tự động thu gọn thành nút hamburger mở `<dialog class="drawer drawer-end">` trên màn hình nhỏ; sử dụng `data-bs-theme="dark"` theo chuẩn Bootstrap 6.
- **Hero Banner:** Sử dụng các lớp tiện ích Bootstrap 6 (`p-7 mb-7 bg-white rounded-5 shadow-sm`, `fs-3xl fw-bold`).
- **Lưới 12 cột đáp ứng (`row g-7` & `md:col-4`):** Hiển thị 3 cột bằng nhau từ màn hình `≥ 768px` và tự động xếp chồng 1 cột trên màn hình nhỏ.
- **Card đồng chiều cao & tối ưu ảnh:** Sử dụng `card h-100 shadow-sm`, `.card-img-top` cao `180px` với `object-fit: cover`, khai báo đầy đủ thuộc tính `width`, `height`, `alt` trong HTML nhằm tránh layout shift.
- **Hỗ trợ Dark Mode:** Dùng biến CSS trong `:root` và tự động chuyển đổi với `@media (prefers-color-scheme: dark)`.

## Project Structure

```text
cse122-2551271168/
├── .gitignore
├── README.md
├── docs/
│   └── ex25-preview.png
├── ex01/ ... ex24/
└── ex25/
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 1-vinh-ha-long.jpg
        ├── 3-thac-ban-gioc.jpg
        └── 4-fansipan.jpg
```

## Installation & Usage

1. Clone repository về máy:
   ```bash
   git clone https://github.com/ngockhanh02042007-svg/cse122-2551271168.git
   cd cse122-2551271168
   ```
2. Chạy một máy chủ cục bộ (ví dụ Python hoặc Live Server trong VS Code) để trình duyệt nạp đúng ES Module của Bootstrap 6:
   ```bash
   python -m http.server 8000 --directory ex25
   ```
3. Truy cập `http://localhost:8000` trên trình duyệt. Kéo hẹp cửa sổ dưới `1024px` để kiểm tra nút hamburger và menu drawer.

## Preview (`ex25`)

![Giao diện Bài 25 - CSE.TLU Travel](docs/ex25-preview.png)

## Author

- **Họ và tên:** Nguyễn Ngọc Khánh
- **Mã sinh viên:** `2551271168`
- **GitHub:** [ngockhanh02042007-svg](https://github.com/ngockhanh02042007-svg)
- **Học phần:** Phát triển ứng dụng Web cơ bản (`CSE122`)
