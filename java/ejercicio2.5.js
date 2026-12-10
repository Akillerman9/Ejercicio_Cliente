function externa() {
  let a = 1;
  let b = 2;

  function interna() {
    let c = 3;
    console.log("Desde interna: a =", a, ", b =", b, ", c =", c);
  }

  interna();
}

externa();

console.log("La función interna accede a a, b (del padre) y c (propia).");
console.log("Desde fuera de interna no se puede acceder a c (ámbito de bloque).");
console.log("Desde fuera de externa no se puede acceder a a ni b.");