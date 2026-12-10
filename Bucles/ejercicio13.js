function some(array, numero) {
  let existe = false;
  for (let num of array) {
    if (num > numero) {
      existe = true;
      break;
    }
  }
  return existe;
}

console.log(some([3, 7, 2, 9], 8));
console.log(some([3, 7, 2, 9], 10));
console.log(some([], 5));