const celda = document.querySelector('td');
const tabla = celda.closest('table');
const filas = tabla.querySelector('tbody').rows.length;
console.log(filas);