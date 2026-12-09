
const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");
const buttons = document.querySelector(".buttons");

let currentValue = "0";
let previousValue = "";
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
    currentOperand.textContent = currentValue;
    previousOperand.textContent = previousValue;
}

function appendNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (currentValue.length >= 14 && !shouldResetScreen) return;

    if (shouldResetScreen) {
        currentValue = number;
        shouldResetScreen = false;
        updateDisplay();
        return;
    }

    if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentValue === "Error") return;

    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operator = selectedOperator;
    shouldResetScreen = true;

    updateDisplay();
}

function calculate() {
    if (operator === null || previousValue === "") return;

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    currentValue = String(Number(result.toPrecision(12)));
    previousValue = "";
    operator = null;
    shouldResetScreen = true;

    updateDisplay();
}

function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}

function deleteNumber() {
    if (currentValue === "Error" || shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1) || "0";
    }

    updateDisplay();
}

function addDecimal() {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (shouldResetScreen) {
        currentValue = "0";
        shouldResetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}

function percentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);
    shouldResetScreen = true;

    updateDisplay();
}

// Button click functionality
buttons.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        appendNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;
        case "delete":
            deleteNumber();
            break;
        case "decimal":
            addDecimal();
            break;
        case "percent":
            percentage();
            break;
        case "equals":
            calculate();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", (event) => {
    if (/^[0-9]$/.test(event.key)) {
        appendNumber(event.key);
    } else if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    } else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    } else if (event.key === "Backspace") {
        deleteNumber();
    } else if (event.key === "Escape") {
        clearCalculator();
    } else if (event.key === ".") {
        addDecimal();
    } else if (event.key === "%") {
        percentage();
    }
});

updateDisplay();
