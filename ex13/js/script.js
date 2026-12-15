"use strict";

const digitParts = [
  document.querySelector('[data-part="hour-tens"]'),
  document.querySelector('[data-part="hour-ones"]'),
  document.querySelector('[data-part="minute-tens"]'),
  document.querySelector('[data-part="minute-ones"]'),
  document.querySelector('[data-part="second-tens"]'),
  document.querySelector('[data-part="second-ones"]')
];

const greeting = document.getElementById("loi-chao");

function getTwoDigits(value) {
  return String(value).padStart(2, "0");
}

function setDigit(image, digit) {
  image.src = `images/${String(digit).padStart(2, "0")}.gif`;
  image.alt = String(Number(digit));
}

function updateGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    greeting.textContent = "Chào buổi sáng";
  } else if (hour >= 12 && hour < 18) {
    greeting.textContent = "Chào buổi chiều";
  } else {
    greeting.textContent = "Chào buổi tối";
  }
}

function updateClock() {
  const now = new Date();
  const values = [
    getTwoDigits(now.getHours()),
    getTwoDigits(now.getMinutes()),
    getTwoDigits(now.getSeconds())
  ];

  values.forEach((value, groupIndex) => {
    setDigit(digitParts[groupIndex * 2], value[0]);
    setDigit(digitParts[groupIndex * 2 + 1], value[1]);
  });

  updateGreeting(now.getHours());
}

updateClock();
window.setInterval(updateClock, 1000);
