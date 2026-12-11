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
const frameworksActitud = ''; // no tiene nota de actitud

// Bases de datos
const bbddExamen = '9';
const bbddPracticas = '5';
const bbddActitud = 'no presentado'; // texto que no es un número

/*
Devuelve el texto sin espacios sobrantes a los lados, con la primera letra en mayúscula y el resto en
minúscula. Debe funcionar igual con ' ane ' que con ' Garcia '. Si el texto queda vacío, devuelve una
cadena vacía.
*/
function limpiarTexto(texto) {
  if (typeof texto == 'string') {
    let trimeado = texto.trim();
    return trimeado.charAt(0).toUpperCase()
          + trimeado.slice(1).toLowerCase();
  } else {
    return '';
  }
}

/*
Devuelve el correo institucional con el formato inicial del nombre + apellido + @iesejemplo.eus, todo en
minúsculas y sin espacios. Con Ane Garcia debe salir agarcia@iesejemplo.eus. No hace falta quitar tildes:
trabaja con los datos tal y como vienen.
*/
function generarEmail(nombre, apellido) {
  return `${nombre.trim().charAt(0)}${apellido.trim()}@ibaiondo.net`.toLowerCase();
}

/*
Recibe un texto y devuelve el número correspondiente. Devuelve null en tres casos: si lo que recibe no es
un string (compruébalo con typeof), si está vacío o solo tiene espacios, y si no se puede convertir a un
número válido. Es la función más importante de la práctica: todas las demás confían en que las notas ya
son números o null.
*/
function aNota(texto) {
  if (typeof texto != 'string') return null;
  
  const trimeado = texto.trim();
  if (trimeado === '') return null;
  
  const nota = Number(trimeado);
  if (isNaN(nota)) return null;

  return nota;
}

/* 
Devuelve true si el valor es una nota real y false si no la hay. Cuidado: un 0 es una nota perfectamente
legítima, así que no puedes escribir if (valor). Compara de forma estricta contra null y undefined con
!==. 
*/
function hayNota(valor) {
  if (valor !== undefined && valor !== null) {
    return (valor !== undefined && valor !== null);
  }
  return false;
}

hayNota(3); true
hayNota(0); true
hayNota(8.5); true
hayNota(null); false
hayNota(undefined); false
/* 
Devuelve la nota si existe y, si no, el valor por defecto. Se usa para dos cosas distintas: poner un 0 en los
cálculos y poner un guion en la pantalla. Tiene que seguir funcionando cuando la nota es 0.
 */
function notaODefecto(nota, valorPorDefecto) {

}

/* 
Recibe números o `null` (ya convertidos), no textos. Devuelve la nota final ponderada: examen 60 %,
prácticas 30 %, actitud 10 %. Las notas que falten cuentan como 0, pero el examen es obligatorio: si no hay
nota de examen devuelve null. Redondea a un decimal.
 */
function calcularFinal(examen, practicas, actitud) {

}

/* 
Comprueba primero si la nota existe: si no, devuelve «No evaluable». Después, con un switch sobre
Math.trunc(nota): 9 o 10 → Sobresaliente; 7 u 8 → Notable; 6 → Bien; 5 → Suficiente; en cualquier otro caso
→ Insuficiente.
 */
function obtenerMencion(nota) {

}
/* 
Devuelve true solo si hay nota, la nota llega a 5 y la asistencia llega al 80 %.
 */
function estaAprobado(notaFinal, asistencia) {

}
/*
Devuelve el nombre de la clase CSS con ternarias anidadas, en tres casos: 'noevaluable' si no hay nota,
'aprobado' si está aprobada, 'suspenso' en el resto.
 */
function claseCss(notaFinal, asistencia) {

}

/*
Devuelve un texto distinto en cinco casos: sin nota → «Sin calificar»; aprobada → «Superada»; nota de 5 o
más pero sin asistencia → «Pendiente por faltas de asistencia»; entre 4 y 5 → «Recuperación en enero»;
menos de 4 → «Debe repetir la evaluación completa».
*/
function mensajeRecuperacion(notaFinal, asistencia) {

}

/*
Es la función principal. Recibe los textos en bruto de una asignatura y la asistencia ya convertida a número.
Usa todas las funciones anteriores y devuelve un bloque de HTML con el nombre, las tres notas parciales
(guion donde falten), la nota final, la mención, el veredicto y el mensaje de recuperación. El bloque lleva
class="asignatura " más lo que devuelva claseCss. Si la nota llega a 5 pero la asistencia no llega al 80 %,
añade además un párrafo con class="aviso". Constrúyelo todo con una plantilla de backticks.

 */
function filaAsignatura(nombre, examenTexto, practicasTexto, actitudTexto, asistencia) {

}


document.querySelector('#app').innerHTML = `
  <header>...</header>
  <hr>

  <section class="ficha">...</section>

  <hr>

  <hr>

  <section class="resumen">...</section>

  <footer>...</footer>
`;

