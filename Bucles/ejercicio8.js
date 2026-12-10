let tirada = 0;
let contador = 0;

do {
  tirada = Math.floor(Math.random() * 6) + 1;
  console.log("Tirada:", tirada);
  contador++;
} while (tirada !== 6);



console.log("Han sido necesarias " + contador + " tiradas");