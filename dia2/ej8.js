const prompt = require("prompt-sync")();

function areaRectangulo(alto, ancho) {
  return alto * ancho;
}

const alto = parseFloat(prompt("Introduce el alto: "));
const ancho = parseFloat(prompt("Introduce el ancho: "));
console.log(`El área del rectángulo es ${areaRectangulo(alto, ancho)}`);