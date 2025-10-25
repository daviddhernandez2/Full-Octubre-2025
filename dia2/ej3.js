let prompt = require('prompt-sync')();

function tablaMultiplicar(num) {
  console.log(`Tabla del ${num}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
  }
}

let num = parseInt(prompt("Introduce un número: "));
tablaMultiplicar(num);