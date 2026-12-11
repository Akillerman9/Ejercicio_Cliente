import './style.css'

const nombreBruto = ' anE ';
const apellidoBruto = ' Garcia ';
let apodo;
const asistenciaTexto = '82';
// DWEC
const dwecExamen = '7.5';
const dwecPracticas = '8';
const dwecActitud = '9';

// Frameworks
const frameworksExamen = '4';
const frameworksPracticas = '6.5';
const frameworksActitud = '' // no tiene nota de actitud

// Bases de datos
const bbddExamen = '9';
const bbddPracticas = '5';
const bbddActitud = 'no presentado' // texto que no es un número

function limpiarTexto(texto) {
  if (typeof texto == 'string') {
    let trimeado = texto.trim();
    return trimeado.charAt(0).toUpperCase()
          + trimeado.slice(1).toLowerCase();
  } else {
    return '';
  }
}

function generarEmail(nombre, apellido) {
  return `${nombre.trim().charAt(0)}${apellido.trim()}@ibaiondo.net`.toLowerCase();
}

function aNota(texto) {
  if (typeof texto !== 'string' ||
      texto.trim() == '' ||
      texto.Number() === NaN
  ) {
    return null
  }
  return texto;
}

console.log(aNota(45));
console.log(aNota(''), aNota('    '));
console.log(aNota("nombreBrutoapellidoBruto"));

document.querySelector('#app').innerHTML = `
  <header>...</header>
  <hr>

  <section class="ficha">...</section>

  <hr>

  <hr>

  <section class="resumen">...</section>

  <footer>...</footer>
`;

