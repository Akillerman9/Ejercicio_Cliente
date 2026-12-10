const texto = "javascript es divertido";
let vocales = 0;

for (let char of texto) {
  if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
    vocales++;
  }
}

console.log("Vocales:", vocales);