const prompt = require("prompt-sync")();

function areaCirculo(radio) {
  return Math.PI * radio ** 2;
}

const radio = parseFloat(prompt("Introduce el radio: "));
console.log(`El área del círculo es ${areaCirculo(radio).toFixed(2)}`);