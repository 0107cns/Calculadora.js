// calculadora.js
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function calcular(a, b, operacion) {
  switch (operacion) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : "Error: división por cero";
    default: return "Operación no válida";
  }
}

function iniciarCalculadora() {
  rl.question("\nIngrese el primer número (o 'salir' para terminar): ", (num1) => {
    if (num1.toLowerCase() === 'salir') {
      console.log("👋 Saliendo de la calculadora...");
      rl.close();
      return;
    }

    rl.question("Ingrese la operación (+, -, *, /): ", (operacion) => {
      rl.question("Ingrese el segundo número: ", (num2) => {
        const resultado = calcular(parseFloat(num1), parseFloat(num2), operacion);
        console.log(`Resultado: ${resultado}`);

        // vuelve a iniciar la calculadora sin cerrarla
        iniciarCalculadora();
      });
    });
  });
}

iniciarCalculadora();
