// writeFile.js
// Ejercicio: escribir un mensaje en un archivo de texto

const fs = require("fs");
const path = require("path");

// Ruta del archivo dentro de la carpeta /files
const filePath = path.join(__dirname, "files", "hello.txt");

// Mensaje a escribir
const message = "Hola desde Node.js, este es mi primer archivo :)";

// writeFileSync escribe de forma síncrona (bloqueante)
// Para el ejercicio es suficiente y más fácil de entender
try {
  fs.writeFileSync(filePath, message, "utf-8");
  console.log("✅ Archivo creado correctamente en:", filePath);
} catch (error) {
  console.error("❌ Error al escribir el archivo:", error.message);
}