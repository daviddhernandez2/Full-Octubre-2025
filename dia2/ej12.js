function fibonacci10() {
  const serie = [0, 1];
  for (let i = 2; i < 10; i++) {
    serie.push(serie[i - 1] + serie[i - 2]);
  }
  console.log("Los primeros 10 números de Fibonacci son:");
  console.log(serie.join(", "));
}

fibonacci10();