
const numeros = [4, 7, 15, 22, 9, 31, 5];
const buscado = 22;

let encontrado = false;

for (let num of numeros) {
  if (num == buscado) {
    encontrado = true;
    break; 
  }
}

if (encontrado) {
  console.log("Número encontrado");
} else {
  console.log("Número no encontrado");
}