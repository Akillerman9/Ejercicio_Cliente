function every(array, numero) {
  if (array.length === 0) {
    return true;
  }
  for (let num of array) {
    if (num <= numero) {
      return false;
    }
  }
  return true;
}

console.log(every([10, 20, 30], 5));
console.log(every([10, 2, 30], 5));
console.log(every([], 5));