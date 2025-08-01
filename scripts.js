//basic math functions
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0) {
        return "Division by zero error";
    }
    return a / b;
}

//function to handle the calculation
function operate(operator) {
    switch (operator) {
        case "+":
            return add;
        case "-":
            return subtract;
        case "*":
            return multiply;
        case "/":
            return divide;
        default:
            return null;
    }
}

//Variables to hold calculator state
let a = null;
let b = null;
let operator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');
const digitButtons = document.querySelectorAll('.digit');
const operatorButtons = document.querySelectorAll('.operator');
const equalsButton = document.querySelector('.equals');
const clearButton = document.querySelector('.clear');

//update the display
function updateDisplay(value) {
    display.textContent = value;
}

//append digit to display
function appendDigit(digit) {
    if (display.textContent === "0" || shouldResetDisplay) {
        display.textContent = digit;
        shouldResetDisplay = false;
    } else {
        display.textContent += digit;
    }
} 

//clear calculator state and display
function clearCalculator() {
    a = null;
    b = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay("0");
}

// handle digit button clicks
digitButtons.forEach(button => {
    button.addEventListener('click', () => {
        appendDigit(button.dataset.digit);
    });
});

// handle operator button clicks
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (a === null) {
            a = parseFloat(display.textContent);
        } else if (operator && !shouldResetDisplay) {
            b = parseFloat(display.textContent);
            const operation = operate(operator);
            if (operation) {
                const result = operation(a, b);
                if (typeof result === 'string') {
                    updateDisplay(result);
                    a = null;
                    operator = null;
                    shouldResetDisplay = true;
                    return;
                }
                a = result;
                updateDisplay(roundResult(a));
            }
        }
        operator = button.dataset.operator;
        shouldResetDisplay = true;
    });
});

equalsButton.addEventListener('click', () => {
  if (operator === null || shouldResetDisplay) return;
  b = parseFloat(display.textContent);
  const operation = operate(operator);
  if (!operation) return;
  const result = operation(a, b);
  if (typeof result === 'string') {
    updateDisplay(result);
    a = null;
    operator = null;
    shouldResetDisplay = true;
    return;
  }
  updateDisplay(roundResult(result));
  a = result;
  operator = null;
  shouldResetDisplay = true;
});

// handle clear button click
clearButton.addEventListener('click', clearCalculator);

//round the results to max 5 decimal places
function roundResult(result) {
    return Math.round(result * 100000) / 100000;
}

//initialize the calculator
clearCalculator();
