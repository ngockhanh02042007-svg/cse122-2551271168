const form = document.querySelector("#form-dang-ky");
const hoTen = document.querySelector("#ho-ten");
const email = document.querySelector("#email");
const matKhau = document.querySelector("#mat-khau");
const xacNhanMatKhau = document.querySelector("#xac-nhan-mat-khau");

function hienThiKetQua(input, hopLe, thongBao) {
  const spanThongBao = input.closest(".nhom-truong").querySelector(".thong-bao");

  input.classList.toggle("input-ok", hopLe);
  input.classList.toggle("input-loi", !hopLe);
  spanThongBao.classList.toggle("hop-le", hopLe);
  spanThongBao.textContent = thongBao;
}

function kiemTraHoTen() {
  const giaTri = hoTen.value.trim();
  const hopLe = giaTri.length >= 2 && /^[\p{L}\s]+$/u.test(giaTri);
  const thongBao = hopLe
    ? "✓ Hợp lệ"
    : "Họ tên không được để trống và phải có ít nhất 2 ký tự";

  hienThiKetQua(hoTen, hopLe, thongBao);
  return hopLe;
}

function kiemTraEmail() {
  const giaTri = email.value.trim();
  const hopLe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(giaTri);
  const thongBao = hopLe
    ? "✓ Hợp lệ"
    : "Email không hợp lệ (thiếu tên miền)";

  hienThiKetQua(email, hopLe, thongBao);
  return hopLe;
}

function kiemTraMatKhau() {
  const hopLe = matKhau.value.length >= 6;
  const thongBao = hopLe
    ? "✓ Hợp lệ"
    : "Mật khẩu phải có ít nhất 6 ký tự";

  hienThiKetQua(matKhau, hopLe, thongBao);
  return hopLe;
}

function kiemTraXacNhanMatKhau() {
  const hopLe =
    xacNhanMatKhau.value.length > 0 &&
    xacNhanMatKhau.value === matKhau.value;
  const thongBao = hopLe
    ? "✓ Hợp lệ"
    : "Mật khẩu xác nhận không khớp";

  hienThiKetQua(xacNhanMatKhau, hopLe, thongBao);
  return hopLe;
}

hoTen.addEventListener("input", kiemTraHoTen);
email.addEventListener("input", kiemTraEmail);
matKhau.addEventListener("input", () => {
  kiemTraMatKhau();
  if (xacNhanMatKhau.value) {
    kiemTraXacNhanMatKhau();
  }
});
xacNhanMatKhau.addEventListener("input", kiemTraXacNhanMatKhau);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const ketQua = [
    kiemTraHoTen(),
    kiemTraEmail(),
    kiemTraMatKhau(),
    kiemTraXacNhanMatKhau()
  ];

  if (ketQua.every(Boolean)) {
    alert("Đăng ký thành công!");
  }
});
