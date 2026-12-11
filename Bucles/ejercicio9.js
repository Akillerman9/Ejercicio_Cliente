const numeros = [2, 5, 8, -1, 10, 13, 20, 7];

for (let num of numeros) {
  if (num < 0) {
    console.log("Encontrado un negativo: se detiene el recorrido");
    break;
  }
  if (num % 2 !== 0) {
    continue;
  }
  console.log(num);
}