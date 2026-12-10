const numeros = [14, -3, 27, 8, 35, -12, 19];

let mayor = numeros[0];
let menor = numeros[0];

for (let num of numeros) {
  if (num > mayor) {
    mayor = num;
  }
  if (num < menor) {
    menor = num;
  }
}

console.log("Mayor:", mayor);
console.log("Menor:", menor);