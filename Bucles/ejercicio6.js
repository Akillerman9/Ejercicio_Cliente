const palabras = ["sol", "mesa", "javascript", "casa", "ordenador"];

let palabraLarga = "";

for (let palabra of palabras) {
  if (palabra.length > 5) {
    palabraLarga = palabra;
    break;
  }
}

console.log("Primera palabra larga:", palabraLarga);