// Esercizio 1
const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
const subtract = (a, b) => a - b;
const divide = (a, b) => a / b;

// funzione che accetta una callback
function calculate(a, b, callback) {
  return callback(a, b);
}

// esempi di utilizzo
console.log(calculate(10, 5, add)); // 15
console.log(calculate(10, 5, subtract)); // 5
console.log(calculate(10, 5, multiply)); // 50
console.log(calculate(10, 5, divide)); // 2

// Esercizio 2

const creaConvertitoreValuta = (tassoDiCambio) => (importo) => importo * tassoDiCambio;

const euroToDollaro = creaConvertitoreValuta(1.1); // 1 euro = 1.1 dollari
const euroToSterlina = creaConvertitoreValuta(0.86); // 1 euro = 0.86 sterline

console.log(euroToDollaro(100)); // Output: 110
console.log(euroToSterlina(100)); // Output: 86