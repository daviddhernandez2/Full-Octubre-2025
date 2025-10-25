// archivo: inputPromptSync.js

const prompt = require("prompt-sync")({ sigint: true }); 
// `{ sigint: true }` permite que Ctrl+C interrumpa el programa

// Pedir los datos al usuario
const nombre = prompt("¿Cuál es tu nombre? ");
const edadStr = prompt("¿Cuántos años tienes? ");
const ciudad = prompt("¿En qué ciudad vives? ");

// Convertir edad a número (opcional)
const edad = Number(edadStr);

// Crear un objeto con los datos
const persona = {
  nombre,
  edad,
  ciudad
};

// Mostrar el objeto
console.log("Datos introducidos:", persona);