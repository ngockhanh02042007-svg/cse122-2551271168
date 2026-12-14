const form = document.querySelector("#form-lich");
const inputNgay = document.querySelector("#nhap-ngay");
const inputThang = document.querySelector("#nhap-thang");
const inputNam = document.querySelector("#nhap-nam");
const hienNam = document.querySelector("#nam");
const hienThang = document.querySelector("#thang");
const hienNgay = document.querySelector("#ngay");
const hienThu = document.querySelector("#thu");
const loiChao = document.querySelector("#loi-chao");

function layLoiChao() {
  const gio = new Date().getHours();

  if (gio < 12) {
    return "Chào buổi sáng!";
  }
  if (gio < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function inLich(event) {
  event.preventDefault();

  const day = Number(inputNgay.value);
  const monthIndex = Number(inputThang.value) - 1;
  const year = Number(inputNam.value);
  const date = new Date(year, monthIndex, day);

  hienNam.textContent = String(date.getFullYear());
  hienThang.textContent = `Tháng ${date.getMonth() + 1}`;
  hienNgay.textContent = String(date.getDate());
  hienThu.textContent = date.toLocaleDateString("vi-VN", {
    weekday: "long",
  });
  loiChao.textContent = layLoiChao();
}

form.addEventListener("submit", inLich);
loiChao.textContent = layLoiChao();
