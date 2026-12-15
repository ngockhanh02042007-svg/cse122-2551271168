const formThemViec = document.querySelector("#form-them-viec");
const nhapViec = document.querySelector("#nhap-viec");
const danhSachViec = document.querySelector("#danh-sach-viec");
const thongKeViec = document.querySelector("#thong-ke-viec");

function capNhatThongKe() {
  const soViecConLai = danhSachViec.querySelectorAll(".muc-viec:not(.da-hoan-thanh)").length;
  thongKeViec.textContent = `Còn ${soViecConLai} việc chưa hoàn thành`;
}

function taoMucViec(tenViec) {
  const mucViec = document.createElement("li");
  mucViec.className = "muc-viec";

  const nutTrangThai = document.createElement("button");
  nutTrangThai.className = "nut-trang-thai";
  nutTrangThai.type = "button";
  nutTrangThai.setAttribute("aria-label", "Đánh dấu hoàn thành");

  const hopKiem = document.createElement("span");
  hopKiem.className = "hop-kiem";
  nutTrangThai.append(hopKiem);

  const ten = document.createElement("span");
  ten.className = "ten-viec";
  ten.textContent = tenViec;

  const nutXoa = document.createElement("button");
  nutXoa.className = "nut-xoa";
  nutXoa.type = "button";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", `Xoá việc ${tenViec}`);

  mucViec.append(nutTrangThai, ten, nutXoa);
  return mucViec;
}

formThemViec.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const tenViec = nhapViec.value.trim();

  if (!tenViec) {
    nhapViec.focus();
    return;
  }

  danhSachViec.append(taoMucViec(tenViec));
  nhapViec.value = "";
  nhapViec.focus();
  capNhatThongKe();
});

danhSachViec.addEventListener("click", (suKien) => {
  const nut = suKien.target.closest("button");
  const mucViec = suKien.target.closest(".muc-viec");

  if (!mucViec) {
    return;
  }

  if (nut?.classList.contains("nut-xoa")) {
    mucViec.remove();
  } else if (
    nut?.classList.contains("nut-trang-thai")
    || suKien.target.classList.contains("ten-viec")
  ) {
    mucViec.classList.toggle("da-hoan-thanh");
    const nutTrangThai = mucViec.querySelector(".nut-trang-thai");
    const daHoanThanh = mucViec.classList.contains("da-hoan-thanh");

    nutTrangThai.setAttribute(
      "aria-label",
      daHoanThanh ? "Đánh dấu chưa hoàn thành" : "Đánh dấu hoàn thành"
    );
  }

  capNhatThongKe();
});

capNhatThongKe();
