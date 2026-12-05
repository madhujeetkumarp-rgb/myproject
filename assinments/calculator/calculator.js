let current = "0";      // display par jo dikh raha hai
let first = null;       // pehla number
let operator = null;    // + - * /
let newNumber = false;  // naya number shuru karna hai ya nahi

const display = document.getElementById("display");

function update() {
  display.value = current;
}

function pressNumber(n) {
  if (current === "Error" || current === "0" || newNumber) {
    current = n;
    newNumber = false;
  } else {
    current += n;
  }
  update();
}

function setOperator(op) {
  if (current === "Error") return;
  first = parseFloat(current);
  operator = op;
  newNumber = true;
}

function calculate() {
  if (operator === null) return;
  const second = parseFloat(current);
  let result;

  if (operator === "+") result = first + second;
  if (operator === "-") result = first - second;
  if (operator === "*") result = first * second;
  if (operator === "/") {
    if (second === 0) {              // division by zero handle
      current = "Error";
      operator = null;
      update();
      return;
    }
    result = first / second;
  }

  current = String(Math.round(result * 100000000) / 100000000);
  operator = null;
  newNumber = true;
  update();
}

function clearAll() {
  current = "0";
  first = null;
  operator = null;
  newNumber = false;
  update();
}