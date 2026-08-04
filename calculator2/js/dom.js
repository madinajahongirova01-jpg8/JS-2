
import { calculate } from './api.js';

let expression = '';

export function showCalculator() {
  const launcher = document.querySelector('#launcher');
  const overlay = document.querySelector('#overlay');
  const closeBtn = document.querySelector('#closeBtn');
  const display = document.querySelector('#display');
  const keys = document.querySelectorAll('.key');
  const backspaceBtn = document.querySelector('#backspaceBtn');

  launcher.onclick = () => {
    overlay.classList.add('open');
  };

  closeBtn.onclick = () => {
    overlay.classList.remove('open');
  };

  backspaceBtn.onclick = () => {
    expression = expression.slice(0, -1);
    display.innerText = expression || '0';
  };

  keys.forEach((key) => {
    key.onclick = () => {
      const value = key.dataset.value;
      const action = key.dataset.action;

      if (action === 'clear') {
        expression = '';
        display.innerText = '0';
        return;
      }

      if (action === 'equals') {
        try {
          expression = String(calculate(expression));
          display.innerText = expression;
        } catch {
          display.innerText = 'ERROR';
          expression = '';
        }
        return;
      }

      if (action === 'paren') {
        expression += '(';
        display.innerText = expression;
        return;
      }

      if (action === 'sign') {
        expression += '-';
        display.innerText = expression;
        return;
      }

      expression += value;
      display.innerText = expression;
    };
  });
}
