const prompt = require("prompt-sync")();

function parOImpar(num) {
  return num % 2 === 0 ? "Es par" : "Es impar";
}

const num = parseInt(prompt("Introduce un número: "));
console.log(parOImpar(num));