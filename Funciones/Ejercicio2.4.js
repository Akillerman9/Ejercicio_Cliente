function hayRepetidos(array) {
  return array.some((valor, indice) => array.indexOf(valor) !== indice);
}

console.log(hayRepetidos([1, 2, 3, 2])); 
console.log(hayRepetidos([1, 2, 3]));    






const ejemplo = [2, 7, 65, 34, 25, -8, 174]:

const nuevoArray 