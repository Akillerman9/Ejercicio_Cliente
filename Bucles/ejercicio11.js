function includes(array, elemento) {
  let encontrado = false;
  for (let item of array) {
    if (item === elemento) {
      encontrado = true;
      break;
    }
  }
  return encontrado;
}

console.log(includes([4, 8, 15, 16], 15));
console.log(includes([4, 8, 15, 16], 20));
console.log(includes([], 1));