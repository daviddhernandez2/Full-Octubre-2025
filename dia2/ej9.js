const prompt = require("prompt-sync")();

function areaTrianguloRectangulo(alto, ancho) {
  return (alto * ancho) / 2;
}

const alto = parseFloat(prompt("Introduce el alto: "));
const ancho = parseFloat(prompt("Introduce el ancho: "));
console.log(`El área del triángulo rectángulo es ${areaTrianguloRectangulo(alto, ancho)}`);