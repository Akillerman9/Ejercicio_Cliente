const numeros = [3, -7, 0, 8, -2, 5, 0, -9, 12];

let positivos = 0;
let negativos = 0;
let ceros = 0;

for (let num of numeros) {
  if (num > 0) {
    positivos++;
  } else if (num < 0) {
    negativos++;
  } else {
    ceros++;
  }
}

console.log("Positivos:", positivos);
console.log("Negativos:", negativos);
console.log("Ceros:", ceros);