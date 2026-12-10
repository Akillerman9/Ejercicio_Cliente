let x = 1;
function f() {
  let x = 2;
  console.log(x);
}
f();
console.log(x);

console.log("Imprime 2 y luego 1. La x de dentro de f() es local (let tiene ámbito de bloque), no modifica la x global.");