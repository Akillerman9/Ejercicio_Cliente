let factor = 10;

function multiplicarExterna(num) {
  return num * factor;
}

function multiplicarParametros(num, factor) {
  return num * factor;
}

console.log(multiplicarExterna(5));
console.log(multiplicarParametros(5, 10));

console.log("Se puede copiar a otro fichero sin tocar nada: multiplicarParametros, porque no depende de variables externas.");