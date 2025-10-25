let prompt = require('prompt-sync')();

function saludarNombre() {
  const nombre = prompt("Introduce tu nombre: ");
  console.log(`Hola ${nombre}, ¡bienvenido/a!`);
}

saludarNombre();