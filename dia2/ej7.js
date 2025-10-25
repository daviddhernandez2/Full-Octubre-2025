let prompt = require('prompt-sync')();

function pow(number) {
    return number ** number;
}

let number = parseInt(prompt("Ingrese un número: "));

console.log(`El numero ${number} elevado a si mismo ${pow(number)}`);