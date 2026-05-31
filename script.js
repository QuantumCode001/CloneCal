const display = document.getElementById("display");

let expression = "";

function appendValue(value) {
    if (display.textContent === "0" && value !== ".") {
        expression = value;
    } else {
        expression += value;
    }

    display.textContent = expression;
}

function clearDisplay() {
    expression = "";
    display.textContent = "0";
}

function calculate() {
    try {
        expression = eval(expression).toString();
        display.textContent = expression;
    } catch {
        display.textContent = "Error";
        expression = "";
    }
}

function toggleSign() {
    if (!expression) return;

    try {
        expression = (parseFloat(expression) * -1).toString();
        display.textContent = expression;
    } catch {
        display.textContent = "Error";
    }
}