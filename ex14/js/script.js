const danhSachKyQuan = [
  {
    ten: "Vịnh Hạ Long",
    hinhAnh: "vinh-ha-long.jpg",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới.",
    chiTiet: "Vịnh Hạ Long nổi tiếng với hàng nghìn đảo đá vôi và cảnh quan biển độc đáo."
  },
  {
    ten: "Hang Sơn Đoòng",
    hinhAnh: "hang-son-doong.jpg",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    chiTiet: "Hang có hệ sinh thái riêng, sông ngầm và những khối thạch nhũ khổng lồ."
  },
  {
    ten: "Thác Bản Giốc",
    hinhAnh: "thac-ban-gioc.jpg",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    chiTiet: "Thác trải dài trên biên giới Việt - Trung với dòng nước trắng xóa."
  },
  {
    ten: "Fansipan",
    hinhAnh: "fansipan.jpg",
    moTa: "\"Nóc nhà Đông Dương\", cao 3.147 m thuộc Lào Cai.",
    chiTiet: "Fansipan là đỉnh núi cao nhất Đông Dương, nổi tiếng với cảnh quan núi rừng."
  },
  {
    ten: "Đồng bằng sông Cửu Long",
    hinhAnh: "dong-bang-song-cuu-long.jpg",
    moTa: "Vựa lúa, vựa trái cây nước của miền Nam.",
    chiTiet: "Vùng đồng bằng có mạng lưới sông ngòi dày đặc và nền văn hóa sông nước."
  },
  {
    ten: "Động Phong Nha",
    hinhAnh: "dong-phong-nha.jpg",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    chiTiet: "Động có hang khô, hang nước và các cảnh quan đá vôi tuyệt đẹp."
  }
];

const luoiKyQuan = document.querySelector("#luoi-ky-quan");

luoiKyQuan.innerHTML = danhSachKyQuan
  .map((kyQuan, index) => `
    <article class="ky-quan" tabindex="0" aria-expanded="false">
      <img src="images/${kyQuan.hinhAnh}" alt="${kyQuan.ten}">
      <div class="noi-dung">
        <h2>${index + 1}. ${kyQuan.ten}</h2>
        <p>${kyQuan.moTa}</p>
        <p class="chi-tiet">${kyQuan.chiTiet}</p>
      </div>
    </article>
  `)
  .join("");

luoiKyQuan.querySelectorAll(".ky-quan").forEach((theKyQuan) => {
  theKyQuan.addEventListener("mouseenter", () => {
    theKyQuan.classList.add("dang-noi-bat");
  });

  theKyQuan.addEventListener("mouseleave", () => {
    theKyQuan.classList.remove("dang-noi-bat");
  });

  theKyQuan.addEventListener("click", () => {
    const dangMo = theKyQuan.classList.toggle("dang-mo");
    theKyQuan.setAttribute("aria-expanded", String(dangMo));
  });

  theKyQuan.addEventListener("keydown", (suKien) => {
    if (suKien.key === "Enter" || suKien.key === " ") {
      suKien.preventDefault();
      theKyQuan.click();
    }
  });
});
