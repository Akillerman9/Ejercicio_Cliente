// === EJERCICIO 4.6 ===
const numeros46 = [7, 4, 9, 6, 8];
let suma = 0;

numeros46.forEach(function (num) {
  suma += num;
});

const media = suma / numeros46.length;

console.log("Suma:", suma.toFixed(1));
console.log("Media:", media.toFixed(1));


// === EJERCICIO 4.7 ===
const dias = ["lunes", "martes", "miércoles", "jueves", "viernes"];

dias.forEach(function (dia, index) {
  if (index % 2 === 0) {
    console.log(`Posición ${index}: ${dia}`);
  }
});


// === EJERCICIO 4.8 ===
console.log("Preparados...");
setTimeout(() => console.log(3), 1000);
setTimeout(() => console.log(2), 2000);
setTimeout(() => console.log(1), 3000);
setTimeout(() => console.log("¡Ya!"), 4000);

setTimeout(() => {
  console.log("Preparados...");
  for (let i = 3; i >= 1; i--) {
    setTimeout(() => console.log(i), (3 - i + 1) * 1000);
  }
  setTimeout(() => console.log("¡Ya!"), 4000);
}, 5000);


// === EJERCICIO 4.9 ===
function transformar(array, funcion) {
  const resultado = [];
  array.forEach(function (elemento) {
    resultado.push(funcion(elemento));
  });
  return resultado;
}

const nums49 = [1, 2, 3, 4, 5];
console.log("Original:", nums49);
console.log("Dobles:", transformar(nums49, (n) => n * 2));

const nombres49 = ["ana", "luis", "maría"];
console.log("Original:", nombres49);
console.log("Mayúsculas:", transformar(nombres49, (nombre) => nombre.toUpperCase()));


// === EJERCICIO 4.10 ===
function buscar(array, condicion) {
  for (let i = 0; i < array.length; i++) {
    if (condicion(array[i])) {
      return array[i];
    }
  }
  return undefined;
}

const notas410 = [7, 8, 3, 9, 4, 6];
console.log("Primera nota suspensa:", buscar(notas410, (nota) => nota < 5));

const nombres410 = ["Ana", "Luis", "María", "Marta", "Pedro"];
console.log('Primer nombre que empieza por "M":', buscar(nombres410, (nombre) => nombre.startsWith("M")));


// === EJERCICIO 4.11 ===
function todos(array, condicion) {
  for (let i = 0; i < array.length; i++) {
    if (!condicion(array[i])) {
      return false;
    }
  }
  return true;
}

function alguno(array, condicion) {
  for (let i = 0; i < array.length; i++) {
    if (condicion(array[i])) {
      return true;
    }
  }
  return false;
}

const notas411 = [7, 8, 5, 9, 6, 10, 4];

console.log("¿Todas aprobadas?", todos(notas411, (n) => n >= 5));
console.log("¿Hay algún 10?", alguno(notas411, (n) => n === 10));
console.log("¿Alguna fuera de 0-10?", alguno(notas411, (n) => n < 0 || n > 10));
console.log("todos([], ...) ->", todos([], () => true));
console.log("alguno([], ...) ->", alguno([], () => true));


// === EJERCICIO 4.12 ===
const nums412 = [10, 9, 100, 25, 1];

console.log("sort() sin argumentos:", [...nums412].sort());
console.log("Menor a mayor:", [...nums412].sort((a, b) => a - b));
console.log("Mayor a menor:", [...nums412].sort((a, b) => b - a));

const nombres412 = ["Maddi", "Jon", "Ane", "Iker"];
console.log("Por longitud:", [...nombres412].sort((a, b) => a.length - b.length));


// === EJERCICIO 4.13 ===
function validar(valor, ...reglas) {
  for (let i = 0; i < reglas.length; i++) {
    const error = reglas[i](valor);
    if (error !== null) {
      return error;
    }
  }
  return "OK";
}

const noVacio = (valor) => (valor === "" || valor === null || valor === undefined ? "No puede estar vacío" : null);
const soloLetras = (valor) => (/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor) ? null : "Solo se permiten letras");
const maximo20 = (valor) => (valor.length > 20 ? "Máximo 20 caracteres" : null);

console.log('validar("Hola", ...):', validar("Hola", noVacio, soloLetras, maximo20));
console.log('validar("", ...):', validar("", noVacio, soloLetras, maximo20));
console.log('validar("Hola123", ...):', validar("Hola123", noVacio, soloLetras, maximo20));
console.log('validar("Un texto muy largo que supera los veinte caracteres", ...):',
  validar("Un texto muy largo que supera los veinte caracteres", noVacio, soloLetras, maximo20));



// === EJERCICIO 4.14 ===
function acumular(array, inicial, combinar) {
  let acumulado = inicial;
  array.forEach(function (elemento) {
    acumulado = combinar(acumulado, elemento);
  });
  return acumulado;
}

const notas414 = [7, 8, 3, 9, 4, 6];

console.log("Suma de notas:", acumular(notas414, 0, (acc, n) => acc + n));
console.log("Nota máxima:", acumular(notas414, 0, (acc, n) => (n > acc ? n : acc)));
console.log("Número de aprobados:", acumular(notas414, 0, (acc, n) => (n >= 5 ? acc + 1 : acc)));

const nombres414 = ["Ana", "Luis", "María", "Pedro"];
console.log("Nombres separados por comas:", acumular(nombres414, "", (acc, nombre, i) => acc + (i > 0 ? ", " : "") + nombre));


// === EJERCICIO 4.15 ===
function repetirCada(ms, veces, accion, alAcabar) {
  let vuelta = 1;
  const intervalo = setInterval(() => {
    accion(vuelta);
    vuelta++;
    if (vuelta > veces) {
      clearInterval(intervalo);
      alAcabar();
    }
  }, ms);
}

repetirCada(
  1000,
  2,
  (vuelta) => console.log("Tic " + vuelta),
  () => console.log("Fin")
);

console.log("Programado");