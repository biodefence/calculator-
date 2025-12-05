let expressionDisplay = document.getElementById('expression');
let resultDisplay = document.getElementById('result');
let fullExpression = '';
let lastResult = null;

function updateDisplay() {
    expressionDisplay.textContent = fullExpression;
    resultDisplay.textContent = fullExpression || '0';
}

function appendNumber(num) {
    if (lastResult !== null) {
        fullExpression = '';
        lastResult = null;
    }
    fullExpression += num;
    updateDisplay();
}

function appendOperator(op) {
    if (lastResult !== null) {
        lastResult = null;
    }
    if (fullExpression === '' && op === '-') {
        fullExpression = '-';
    } else if (fullExpression !== '') {
        const lastChar = fullExpression.slice(-1);
        if (['+', '-', '*', '/', '^', '%'].includes(lastChar)) {
            fullExpression = fullExpression.slice(0, -1) + op;
        } else {
            fullExpression += op;
        }
    }
    updateDisplay();
}

function appendFunction(func) {
    if (lastResult !== null) {
        fullExpression = '';
        lastResult = null;
    }
    fullExpression += func;
    updateDisplay();
}

function appendBracket(bracket) {
    if (lastResult !== null) {
        fullExpression = '';
        lastResult = null;
    }
    fullExpression += bracket;
    updateDisplay();
}

function appendConstant(constant) {
    if (lastResult !== null) {
        fullExpression = '';
        lastResult = null;
    }
    if (constant === 'pi') {
        fullExpression += Math.PI;
    } else if (constant === 'e') {
        fullExpression += Math.E;
    }
    updateDisplay();
}

function calculate() {
    if (fullExpression === '') return;
    
    try {
        let expr = fullExpression
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/\^/g, '**')
            .replace(/sin\(/g, 'Math.sin(')
            .replace(/cos\(/g, 'Math.cos(')
            .replace(/tan\(/g, 'Math.tan(')
            .replace(/sqrt\(/g, 'Math.sqrt(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(');
        
        const result = eval(expr);
        expressionDisplay.textContent = fullExpression + ' =';
        resultDisplay.textContent = result;
        lastResult = result;
        
        setTimeout(() => {
            fullExpression = result.toString();
            expressionDisplay.textContent = '';
            updateDisplay();
        }, 1500);
    } catch (error) {
        resultDisplay.textContent = 'Error';
        setTimeout(() => {
            clearDisplay();
        }, 1500);
    }
}

function clearDisplay() {
    fullExpression = '';
    lastResult = null;
    updateDisplay();
}

function deleteLast() {
    if (fullExpression.length > 0) {
        fullExpression = fullExpression.slice(0, -1);
    }
    updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    e.preventDefault();
    
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    } else if (e.key === '.') {
        appendNumber('.');
    } else if (e.key === '+') {
        appendOperator('+');
    } else if (e.key === '-') {
        appendOperator('-');
    } else if (e.key === '*') {
        appendOperator('*');
    } else if (e.key === '/') {
        appendOperator('/');
    } else if (e.key === '^') {
        appendOperator('^');
    } else if (e.key === '%') {
        appendOperator('%');
    } else if (e.key === '(') {
        appendBracket('(');
    } else if (e.key === ')') {
        appendBracket(')');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearDisplay();
    } else if (e.key === 'Backspace') {
        deleteLast();
    } else if (e.key === 's') {
        appendFunction('sin(');
    } else if (e.key === 'o') {
        appendFunction('cos(');
    } else if (e.key === 't') {
        appendFunction('tan(');
    } else if (e.key === 'r') {
        appendFunction('sqrt(');
    } else if (e.key === 'l') {
        appendFunction('log(');
    } else if (e.key === 'n') {
        appendFunction('ln(');
    } else if (e.key === 'p') {
        appendConstant('pi');
    } else if (e.key === 'e') {
        appendConstant('e');
    }
});
