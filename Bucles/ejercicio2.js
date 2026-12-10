
const numeros = [3, 8, 12, 5, 7, 10, 21, 4];

let suma = 0;

for (let num of numeros) {
  if (num % 2 !== 0) {
    continue;
  }
  suma += num;  // solo se ejecuta si es par
}

console.log("Suma de los pares:", suma);  // 34