function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
}
function calculate(operation) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const out = document.getElementById("result");
  if (x === "" || y === "") {
    out.textContent = "Please enter both numbers";
    return;
  }
  out.textContent = "Result: " + operation(Number(x), Number(y));
}
const operations = { add: add, sub: subtract, mul: multiply, div: divide };
for (const id in operations) {
  document.getElementById(id).addEventListener("click", () => calculate(operations[id]));
}
