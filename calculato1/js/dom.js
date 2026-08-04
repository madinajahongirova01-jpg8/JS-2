import { OPERATORS, prettyDisplay, computeResult } from './api.js';


let launcher, overlay, closeBtn, exprEl, resultEl, backspaceBtn, keys;
let expression = '';
let openParens = 0;
let justEvaluated = false;

function cacheElements() {
  launcher = document.getElementById('launcher');
  overlay = document.getElementById('overlay');
  closeBtn = document.getElementById('closeBtn');
  exprEl = document.getElementById('expr');
  resultEl = document.getElementById('result');
  backspaceBtn = document.getElementById('backspaceBtn');
  keys = document.querySelectorAll('.key');
}

function updateDisplay() {
  resultEl.textContent = expression === '' ? '0' : expression;
}

function clearAll() {
  expression = '';
  openParens = 0;
  justEvaluated = false;
  exprEl.innerHTML = '&nbsp;';
  updateDisplay();
}

function backspace() {
  if (justEvaluated) {
    clearAll();
    return;
  }
  expression = expression.slice(0, -1);
  updateDisplay();
}

function appendValue(val) {
  const isOperator = OPERATORS.includes(val);

  if (justEvaluated) {
    justEvaluated = false;
    if (!isOperator) {
      expression = '';
    }
  }

  if (isOperator) {
    if (expression === '') {
      if (val === '-') expression += val;
      updateDisplay();
      return;
    }
    const lastChar = expression.slice(-1);
    if (OPERATORS.includes(lastChar)) {
      // ивазкунии амалиёти қаблӣ ба ҳои нав (на илова)
      expression = expression.slice(0, -1) + val;
      updateDisplay();
      return;
    }
  } else if (val === '.') {
    const lastSegment = expression.split(/[+\-*/(]/).pop();
    if (lastSegment.includes('.')) {
      return;
    }
  }

  expression += val;
  updateDisplay();
}

function toggleParen() {
  if (openParens > 0 && /[\d)]$/.test(expression) === false) {
    expression += '(';
    openParens++;
  } else if (openParens > 0) {
    expression += ')';
    openParens--;
  } else {
    expression += '(';
    openParens++;
  }
  justEvaluated = false;
  updateDisplay();
}

function toggleSign() {
  const match = expression.match(/(-?\d+\.?\d*)$/);
  if (!match) return;
  const num = match[1];
  const start = expression.length - num.length;
  const negated = num.startsWith('-') ? num.slice(1) : '-' + num;
  expression = expression.slice(0, start) + negated;
  updateDisplay();
}

function evaluate() {
  if (expression === '') return;

  try {
    const rounded = computeResult(expression);
    exprEl.textContent = prettyDisplay(expression);
    expression = String(rounded);
    resultEl.textContent = expression;
    justEvaluated = true;
    openParens = 0;
  } catch (err) {
    resultEl.textContent = 'ERROR';
    expression = '';
    justEvaluated = true;
  }
}

function bindEvents() {
  launcher.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.remove('open');
  });

  keys.forEach((key) => {
    key.addEventListener('click', () => {
      const action = key.dataset.action;
      const value = key.dataset.value;

      if (action === 'clear') return clearAll();
      if (action === 'paren') return toggleParen();
      if (action === 'sign') return toggleSign();
      if (action === 'equals') return evaluate();
      if (value !== undefined) return appendValue(value);
    });
  });

  backspaceBtn.addEventListener('click', backspace);
}

// Ин функсия аз main.js даъват карда мешавад барои сар кардани калкулятор
export function initCalculator() {
  cacheElements();
  bindEvents();
  clearAll();
}
