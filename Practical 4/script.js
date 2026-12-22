// Read the two input values and return numbers, or show an error for empty input.
function getNumbers() {
  const firstText = document.getElementById("number1").value.trim();
  const secondText = document.getElementById("number2").value.trim();

  if (firstText === "" || secondText === "") {
    showResult("Please enter both numbers.");
    return null;
  }

  const first = Number(firstText);
  const second = Number(secondText);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    showResult("Please enter valid numbers.");
    return null;
  }
  return [first, second];
}

function showResult(message) {
  document.getElementById("result").textContent = message;
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) {
    showResult("Error: Division by zero is not allowed.");
    return null;
  }
  return a / b;
}

function calculate(operation) {
  const numbers = getNumbers();
  if (numbers === null) return;

  const [a, b] = numbers;
  let answer;

  switch (operation) {
    case "add": answer = add(a, b); break;
    case "subtract": answer = subtract(a, b); break;
    case "multiply": answer = multiply(a, b); break;
    case "divide":
      answer = divide(a, b);
      if (answer === null) return;
      break;
    default:
      showResult("Unknown operation.");
      return;
  }

  showResult("Result: " + answer);
}

// Attach click handlers to all calculator buttons using addEventListener().
document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    calculate(button.dataset.operation);
  });
});
