// ===== State =====
let current = "0";       // display par jo dikh raha hai
let first = null;        // pehla number
let operator = null;     // + - * /
let newNumber = false;   // naya number shuru karna hai ya nahi
let waitingSecond = false; // operator dabaya, par dusra number abhi nahi aaya

const MAX_DIGITS = 15;
const display = document.getElementById("display");

function update() {
  display.value = current;
}

// Floating point fix: 0.1 + 0.2 => 0.3
function clean(num) {
  // 15 digit tak sahi rakho (0.1+0.2 => 0.3); display mein na samaye to digits ghatao
  for (let p = 15; p >= 6; p--) {
    const s = String(parseFloat(num.toPrecision(p)));
    if (s.length <= 16) return s;
  }
  // phir bhi lamba ho (bahut bada/chhota number) to scientific form: 9.9e+16
  return parseFloat(num.toExponential(8)).toExponential();
}

function showError() {
  current = "Error";
  first = null;
  operator = null;
  newNumber = true;
  waitingSecond = false;
  update();
}

// ===== Number / decimal =====
function pressNumber(n) {
  if (current === "Error") clearAll();
  waitingSecond = false;

  if (newNumber || current === "0") {
    current = n;
    newNumber = false;
  } else if (current === "-0") {
    current = "-" + n;
  } else {
    if (current.replace(/[-.]/g, "").length >= MAX_DIGITS) return; // digit limit
    current += n;
  }
  update();
}

function pressDecimal() {
  if (current === "Error") clearAll();
  waitingSecond = false;

  if (newNumber) {
    current = "0.";
    newNumber = false;
  } else if (!current.includes(".")) {
    current += ".";
  }
  update();
}

// ===== Operators =====
function setOperator(op) {
  if (current === "Error") return;

  // chained calculation: 5 + 3 + 2 => pehle 5 + 3 calculate hoga
  if (operator !== null && !waitingSecond) {
    calculate();
    if (current === "Error") return;
  }

  first = parseFloat(current);
  operator = op;
  newNumber = true;
  waitingSecond = true;
}

function calculate() {
  if (current === "Error" || operator === null || first === null) return;
  if (waitingSecond) return; // dusra number nahi dabaya => "=" kuch nahi karega

  const second = parseFloat(current);
  let result;

  if (operator === "+") result = first + second;
  else if (operator === "-") result = first - second;
  else if (operator === "*") result = first * second;
  else if (operator === "/") {
    if (second === 0) {            // division by zero (5/0 and 0/0)
      showError();
      return;
    }
    result = first / second;
  }

  if (!Number.isFinite(result)) {  // overflow / Infinity / NaN
    showError();
    return;
  }

  current = clean(result);
  first = null;
  operator = null;
  newNumber = true;
  update();
}

// ===== Extra buttons =====
function toggleSign() {
  if (current === "Error" || current === "0") return;
  current = current.startsWith("-") ? current.slice(1) : "-" + current;
  waitingSecond = false;
  update();
}

function percent() {
  if (current === "Error") return;
  current = clean(parseFloat(current) / 100);
  newNumber = true;
  waitingSecond = false;
  update();
}

function backspace() {
  if (current === "Error") { clearAll(); return; }
  if (newNumber) return; // result ko edit nahi karna
  current = current.slice(0, -1);
  if (current === "" || current === "-" || current === "-0") current = "0";
  update();
}

function clearAll() {
  current = "0";
  first = null;
  operator = null;
  newNumber = false;
  waitingSecond = false;
  update();
}

// ===== Keyboard support =====
document.addEventListener("keydown", function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return; // Ctrl+R, Ctrl+- (zoom) etc. na rukein
  const k = e.key;
  if (k.length === 1 && k >= "0" && k <= "9") pressNumber(k);
  else if (k === ".") pressDecimal();
  else if (k === "x" || k === "X") setOperator("*");
  else if (k === "+" || k === "-" || k === "*" || k === "/") {
    e.preventDefault();
    setOperator(k);
  } else if (k === "Enter" || k === "=") {
    e.preventDefault();
    calculate();
  } else if (k === "Backspace") backspace();
  else if (k === "Escape" || k === "Delete") clearAll();
  else if (k === "%") percent();
});

// Button click ke baad focus hata do, warna keyboard Enter dabane par
// wahi button dobara chal jata hai (jaise 7 click karke Enter => 7 dobara)
document.addEventListener("click", function (e) {
  if (e.target.tagName === "BUTTON") e.target.blur();
});

update();