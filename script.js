
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

let currentInput = '';
let previousInput = '';
let operator = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (isNumber(value) || value === '.') {
            currentInput += value;
            updateDisplay(currentInput);
        } else if (isOperator(value)) {
            if (currentInput === '') return;
            if (previousInput !== '') {
                calculate();
            }
            operator = value;
            previousInput = currentInput;
            currentInput = '';
        } else if (value === '=') {
            if (currentInput === '' || previousInput === '') return;
            calculate();
            operator = '';
        } else if (value === 'C') {
            clear();
        } else if (value === '←') {
            backspace();
        } else if (value === '%') {
            percentage();
        }
    });
});

function isNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
}

function isOperator(value) {
    return ['+', '-', '*', '/'].includes(value);
}

function updateDisplay(value) {
    display.textContent = value;
}

function calculate() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    previousInput = '';
    updateDisplay(currentInput);
}

function clear() {
    currentInput = '';
    previousInput = '';
    operator = '';
    updateDisplay('0');
}

function backspace() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay(currentInput || '0');
}

function percentage() {
    if (currentInput === '') return;
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay(currentInput);
}

