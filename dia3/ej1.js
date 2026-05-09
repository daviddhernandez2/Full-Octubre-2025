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

//Ejercicio 10: Separa el string y vuelve a convertirlo en array usando .split()
console.log("\nSepara el string y vuelve a convertirlo en array usando .split()");
const array2 = string.split(',');
console.log(array2);

//NIVEL 2 — Recorrer, modificar y buscar

// Ejercicio 10: Recorre el array e imprime cada valor + posición

console.log("\nRecorre el array e imprime cada valor + posición)");
array2.forEach((valor, indice) => {
  console.log(`Posición ${indice}: ${valor}`);
});

// Ejercicio 11:  Recorre y modifica cada valor
console.log("\n Recorre y modifica cada valor)");
array2.forEach((valor, indice) => {
  console.log(`Nuevo valor: ${valor} modificado`);
});


// Ejercicio 13:  Busca un valor (.includes o .indexOf)
console.log("\n Busca un valor (.includes o .indexOf)");
console.log(array2.includes("40"));
console.log(array2.indexOf("40"));

// Ejercicio 14:  Filtra elementos (.filter)
console.log("\n  Filtra elementos (.filter))");
const mayoresDe50 = array2.filter((valor) => Number(valor) > 50);
console.log(mayoresDe50);

// NIVEL 3 — Desestructuración y Spread

// Ejercicio 14: Deconstruye el array en variables
console.log("\n  Deconstruye el array en variables");
const [a, b, c, d] = array2;
console.log(a);
console.log(b);
console.log(c);
console.log(d);

//Ejercicio 15: Spread Syntax — copiar y combinar arrays
console.log("\n  Spread Syntax — copiar");

const copia = [...array2];
console.log(copia);

console.log("\n  Spread Syntax — combinar");
const combinado = [...array2, ...array];
console.log(combinado);

console.log("\n  Spread Syntax - Añadir elementos sin mutar el original");
const extendido = [...array2, "nuevo"];
console.log(extendido);