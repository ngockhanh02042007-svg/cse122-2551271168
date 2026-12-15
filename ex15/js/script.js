"use strict";

const expressionElement = document.getElementById("phep-tinh");
const resultElement = document.getElementById("ket-qua");
const keypad = document.querySelector(".ban-phim");

let expression = "";
let justCalculated = false;

function displayExpression() {
  expressionElement.textContent = expression || "0";
}

function displayResult(value) {
  resultElement.textContent = value;
}

function clear() {
  expression = "";
  justCalculated = false;
  displayExpression();
  displayResult("0");
}

function getOpenParentheses() {
  let open = 0;
  let closed = 0;

  for (const character of expression) {
    if (character === "(") {
      open += 1;
    } else if (character === ")") {
      closed += 1;
    }
  }

  return open - closed;
}

function appendParenthesis() {
  const lastCharacter = expression.at(-1);
  const openCount = getOpenParentheses();
  const canClose = openCount > 0 && /[\d)]/.test(lastCharacter || "");

  if (canClose) {
    expression += ")";
  } else {
    if (/[\d)]/.test(lastCharacter || "")) {
      expression += "×";
    }
    expression += "(";
  }

  justCalculated = false;
  displayExpression();
}

function appendValue(value) {
  const lastCharacter = expression.at(-1);

  if (justCalculated && /\d|\)|%/.test(value)) {
    expression = "";
  }
  justCalculated = false;

  if (/[+\-×÷]/.test(value)) {
    if (!expression && value !== "-") {
      return;
    }

    if (/[+\-×÷]/.test(lastCharacter || "")) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  } else if (value === "%") {
    if (/[\d)]/.test(lastCharacter || "")) {
      expression += value;
    }
  } else if (value === ".") {
    const numberPart = expression.match(/(?:^|[+\-×÷(])(\d*\.?\d*)$/)?.[1] || "";
    if (!numberPart.includes(".")) {
      expression += expression && /[\d)]/.test(lastCharacter) ? "." : "0.";
    }
  } else {
    expression += value;
  }

  displayExpression();
}

function tokenize(source) {
  const tokens = source.match(/\d+(?:\.\d*)?|\.\d+|[()+\-×÷%]/g) || [];
  const compactSource = source.replace(/\s+/g, "");

  if (tokens.join("") !== compactSource) {
    throw new Error("Phép tính không hợp lệ");
  }

  return tokens;
}

function createParser(tokens) {
  let position = 0;

  function parsePrimary() {
    const token = tokens[position];

    if (/^\d/.test(token || "")) {
      position += 1;
      return Number(token);
    }

    if (token === "(") {
      position += 1;
      const value = parseAddSubtract();
      if (tokens[position] !== ")") {
        throw new Error("Thiếu dấu ngoặc");
      }
      position += 1;
      return value;
    }

    if (token === "-") {
      position += 1;
      return -parsePrimary();
    }

    throw new Error("Phép tính không hợp lệ");
  }

  function parsePercent() {
    let value = parsePrimary();
    while (tokens[position] === "%") {
      position += 1;
      value /= 100;
    }
    return value;
  }

  function parseMultiplyDivide() {
    let value = parsePercent();

    while (tokens[position] === "×" || tokens[position] === "÷") {
      const operator = tokens[position];
      position += 1;
      const nextValue = parsePercent();

      if (operator === "×") {
        value *= nextValue;
      } else {
        if (nextValue === 0) {
          throw new Error("Không thể chia cho 0");
        }
        value /= nextValue;
      }
    }

    return value;
  }

  function parseAddSubtract() {
    let value = parseMultiplyDivide();

    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position];
      position += 1;
      const nextValue = parseMultiplyDivide();
      value = operator === "+" ? value + nextValue : value - nextValue;
    }

    return value;
  }

  function parse() {
    const value = parseAddSubtract();
    if (position !== tokens.length) {
      throw new Error("Phép tính không hợp lệ");
    }
    return value;
  }

  return { parse };
}

function formatResult(value) {
  if (!Number.isFinite(value)) {
    throw new Error("Kết quả không xác định");
  }

  return Number(value.toPrecision(12)).toString();
}

function calculate() {
  if (!expression) {
    return;
  }

  try {
    const parser = createParser(tokenize(expression));
    const result = formatResult(parser.parse());
    expressionElement.textContent = expression;
    displayResult(result);
    expression = result;
    justCalculated = true;
  } catch (error) {
    displayResult(error.message);
  }
}

keypad.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  if (button.dataset.action === "clear") {
    clear();
  } else if (button.dataset.action === "equals") {
    calculate();
  } else if (button.dataset.action === "parenthesis") {
    appendParenthesis();
  } else {
    appendValue(button.dataset.value);
  }
});

clear();
