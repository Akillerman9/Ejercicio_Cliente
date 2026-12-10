function nota(valor) {
  if (valor < 5) return "Suspenso";
  if (valor < 7) return "Aprobado";
  if (valor < 9) return "Notable";
  return "Sobresaliente";
}

console.log(nota(3));
console.log(nota(5));
console.log(nota(7.5));
console.log(nota(9.5));