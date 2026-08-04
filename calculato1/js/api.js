export const OPERATORS = ['+', '-', '*', '/'];

export function prettyDisplay(str) {
  return str
    .replace(/\*/g, ' × ')
    .replace(/\//g, ' ÷ ')
    .replace(/-/g, ' − ')
    .replace(/\+/g, ' + ');
}

export function safeEval(expr) {
  if (!/^[0-9+\-*/().%\s]+$/.test(expr)) {
    throw new Error('Ифодаи нодуруст');
  }

  const converted = expr.replace(/(\d+\.?\d*)%/g, '($1/100)');

  return Function('"use strict"; return (' + converted + ')')();
}

export function computeResult(expression) {
  const value = safeEval(expression);

  if (!isFinite(value) || isNaN(value)) {
    throw new Error('Хатои математикӣ');
  }

  return Math.round(value * 1e10) / 1e10;
}
