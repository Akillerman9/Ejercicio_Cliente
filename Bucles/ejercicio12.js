function indexOf(array, elemento) {
  let posicion = 0;
  for (let item of array) {
    if (item === elemento) {
      return posicion;
    }
    posicion++;
  }
  return -1;
}

console.log(indexOf(["a", "b", "c", "b"], "b"));
console.log(indexOf(["a", "b", "c"], "a"));
console.log(indexOf(["a", "b", "c"], "z"));