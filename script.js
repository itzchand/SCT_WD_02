document.addEventListener('DOMContentLoaded', () => {
    const display = document.querySelector('.calculator-display');
    const buttons = document.querySelectorAll('.calculator-buttons button');

    let firstValue = '';
    let operator = '';
    let secondValue = '';
    let shouldResetDisplay = false;
    let expression = '';

    const operatorSymbols = {
        'add': '+',
        'subtract': '-',
        'multiply': '*',
        'divide': '/'
    };

    const calculate = (n1, op, n2) => {
        let firstNum = parseFloat(n1);
        let secondNum = parseFloat(n2);
        if (op === 'add') return firstNum + secondNum;
        if (op === 'subtract') return firstNum - secondNum;
        if (op === 'multiply') return firstNum * secondNum;
        if (op === 'divide') {
            if (secondNum === 0) return 'Error: Div by 0';
            return firstNum / secondNum;
        }
        return secondNum;
    };

    buttons.forEach(button => {
        button.addEventListener('click', e => {
            const buttonValue = e.target.textContent;
            const action = e.target.dataset.action;
            let displayValue = display.textContent;

            if (!action) {
                if (shouldResetDisplay) {
                    display.textContent = buttonValue;
                    shouldResetDisplay = false;
                    expression = buttonValue;
                } else {
                    if (displayValue === '0' || displayValue.includes('Error')) {
                        display.textContent = buttonValue;
                        expression = buttonValue;
                    } else {
                        display.textContent += buttonValue;
                        expression += buttonValue;
                    }
                }
            }

            if (action === 'decimal') {
                if (!displayValue.includes('.')) {
                    display.textContent += '.';
                    expression += '.';
                }
            }

            if (
                action === 'add' ||
                action === 'subtract' ||
                action === 'multiply' ||
                action === 'divide'
            ) {
                if (firstValue && operator && !shouldResetDisplay) {
                    const result = calculate(firstValue, operator, displayValue.split(operatorSymbols[operator]).pop().trim());
                    display.textContent = result;
                    firstValue = result;
                    expression = result + ' ' + operatorSymbols[action] + ' ';
                } else {
                    firstValue = displayValue;
                    expression = displayValue + ' ' + operatorSymbols[action] + ' ';
                }
                operator = action;
                shouldResetDisplay = true;
            }

            if (action === 'clear') {
                display.textContent = '0';
                firstValue = '';
                operator = '';
                secondValue = '';
                shouldResetDisplay = false;
                expression = '';
            }

            if (action === 'calculate') {
                if (firstValue && operator && !shouldResetDisplay) {
                    secondValue = displayValue.split(operatorSymbols[operator]).pop().trim();
                    const result = calculate(firstValue, operator, secondValue);
                    display.textContent = result;
                    expression = `${firstValue} ${operatorSymbols[operator]} ${secondValue} = ${result}`;
                    firstValue = result;
                    shouldResetDisplay = true;
                    operator = '';
                } else if (firstValue && !operator) {
                    // If equals is pressed after a previous calculation
                    expression = `${firstValue} = ${firstValue}`;
                }
            }
        });
    });
});