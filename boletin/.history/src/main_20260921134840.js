import './style.css'

document.querySelector('#app').innerHTML = `
<header>...</header>
<hr>
<section class="ficha">...</section>
<hr>
${filaAsignatura('DWEC', dwecExamen, dwecPracticas, dwecActitud, asistencia)}
${filaAsignatura('Frameworks', ...)}
${filaAsignatura('Bases de datos', ...)}
<hr>
<section class="resumen">...</section>
<footer>...</footer>
`

