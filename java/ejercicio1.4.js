function mediaDe(...notas) {
  if (notas.length === 0) return 0;
  const suma = notas.reduce((acc, n) => acc + n, 0);
  return parseFloat((suma / notas.length).toFixed(2));
}

console.log(mediaDe());
console.log(mediaDe(8));
console.log(mediaDe(5, 7, 9, 3, 8, 6));