for (let i = 0; i < 3; i++) {}
// console.log(i);

for (var j = 0; j < 3; j++) {}
console.log(j);

console.log("Falla console.log(i) con let, porque i solo existe dentro del for (ámbito de bloque).");
console.log("console.log(j) con var funciona e imprime 3, porque var no tiene ámbito de bloque y j 'se escapa' del for.");