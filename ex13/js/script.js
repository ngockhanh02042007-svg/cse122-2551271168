"use strict";

const digitElements = {
  hourTens: document.querySelector('[data-part="hour-tens"]'),
  hourOnes: document.querySelector('[data-part="hour-ones"]'),
  minuteTens: document.querySelector('[data-part="minute-tens"]'),
  minuteOnes: document.querySelector('[data-part="minute-ones"]'),
  secondTens: document.querySelector('[data-part="second-tens"]'),
  secondOnes: document.querySelector('[data-part="second-ones"]')
};

const greetingElement = document.getElementById("loi-chao");

function splitDigits(value) {
  return [Math.floor(value / 10), value % 10];
}

function formatDigitSrc(digit) {
  return `images/${String(digit).padStart(2, "0")}.gif`;
}

function setDigitImage(element, digit) {
  if (!element) {
    return;
  }
  const nextSrc = formatDigitSrc(digit);
  if (element.getAttribute("src") !== nextSrc) {
    element.setAttribute("src", nextSrc);
    element.setAttribute("alt", String(digit));
  }
}

function getGreetingByHour(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function updateClock() {
  const now = new Date();
  const [hourTens, hourOnes] = splitDigits(now.getHours());
  const [minuteTens, minuteOnes] = splitDigits(now.getMinutes());
  const [secondTens, secondOnes] = splitDigits(now.getSeconds());

  setDigitImage(digitElements.hourTens, hourTens);
  setDigitImage(digitElements.hourOnes, hourOnes);
  setDigitImage(digitElements.minuteTens, minuteTens);
  setDigitImage(digitElements.minuteOnes, minuteOnes);
  setDigitImage(digitElements.secondTens, secondTens);
  setDigitImage(digitElements.secondOnes, secondOnes);

  if (greetingElement) {
    greetingElement.textContent = getGreetingByHour(now.getHours());
  }
}

updateClock();
window.setInterval(updateClock, 1000);
