const prompt = require("prompt-sync")();

function contieneS(texto) {
  return texto.toLowerCase().includes("s");
}

const texto = prompt("Introduce un texto: ");
console.log(`El texto ingresado ${contieneS(texto) ? "contiene" : "no contiene"} la letra 's'.`);