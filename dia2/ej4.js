let prompt = require('prompt-sync')();

function saludar(nombre) {
  console.log(`Hola ${nombre}, ¿cómo estás hoy?`);
}

function procesarEntradaUsuario() {
  const nombre = prompt("¿Cuál es tu nombre? ");
  saludar(nombre);
}

procesarEntradaUsuario();