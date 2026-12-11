const numeros = [14, 3, 27, 8, 35, 2, 19];

let mayor = numeros[0];

for (let num of numeros) {
  if (num > mayor) {
    mayor = num;
  }
}

console.log("Mayor:", mayor);