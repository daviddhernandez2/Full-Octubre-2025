// Nivel 1: Operaciones básicas con arrays

// Ejercicio 1: Array inicial
console.log("\nArray inicial");
let array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log(array);

// Ejercicio 2: Elementos en posiciones 3 y 6 del array
console.log("\nElementos en posiciones 3 y 6 del array");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log([array[2], array[5]]);

// Ejercicio 3: Longitud del array
console.log("\nLongitud del array");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log(array.length);

// Ejercicio 4: Añade un valor al inicio del array
console.log("\nAñade un valor al inicio del array");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
array.unshift(110);
console.log(array);

// Ejercicio 5: Añade un valor al final del array
console.log("\nAñade un valor al final del array");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
array.push(0);
console.log(array);

// Ejercicio 6: Elimina los elementos de las posiciones 5 y 6
console.log("\nElimina los elementos de las posiciones 5 y 6");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
array.splice(5, 2);
console.log(array);

// Ejercicio 7: Posición de un valor en el array
console.log("\nPosición de un valor en el array");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const posicion = array.indexOf(30);
console.log(posicion);

// Ejercicio 8: Invierte el orden del array usando .reverse()
console.log("\nInvierte el orden del array usando .reverse()");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
array.reverse();
console.log(array);

// Ejercicio 9: Convierte el array en un string separado por comas usando .join()
console.log("\nConvierte el array en un string separado por comas usando .join()");
array = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const string = array.join(',');
console.log(string);

// Ejercicio 10: Separa el string y vuelve a convertirlo en array usando .split()
console.log("\nSepara el string y vuelve a convertirlo en array usando .split()");
const array2 = string.split(',');
console.log(array2);


// Ejercicio 11: Recorre el array y modifica cada valor, añadiéndole algo 

// Ejercicio 12: Busca un valor en el array usando .includes() o .indexOf().


// Ejercicio 13: Filtra algunos elementos del array usando .filter()
console.log("\nFiltra algunos elementos del array usando .filter()");
let arrayNumero = [
    { numero: '3', nombre: 'tres' },
    { numero: '2', nombre: 'dos' },
    { numero: '1', nombre: 'uno' },

]

let filtrar = arrayNumero.filter(resultado => resultado.nombre==='dos');
console.log(filtrar);


// Ejercicio 14: Deconstruye el array en variables individuales. Muestra cada variable por consola en un console.log distinto.

// Ejercicio 15: Investiga y practica ejemplos de Spread Syntax (...). Completa y ejecuta ejemplos que combinen arrays o copien datos.