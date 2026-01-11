export function divide(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('divide expects two numbers');
  }

  if (Number.isNaN(a) || Number.isNaN(b)) {
    throw new TypeError('divide expects two valid numbers');
  }

  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  } 
    return a / b;
}
