const prompt = require("prompt-sync")();

function potencia(base, exponente) {
  return base ** exponente;
}

const base = parseFloat(prompt("Introduce la base: "));
const exp = parseFloat(prompt("Introduce el exponente: "));
console.log(`${base} elevado a ${exp} = ${potencia(base, exp)}`);