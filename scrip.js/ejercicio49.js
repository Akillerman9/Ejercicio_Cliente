const nombre = "  mArTa ";
const edad = "20";
const curso = "";

const nombreLimpio = nombre.trim().toUpperCase();

const edadNumerica = Number(edad);

const cursoFinal = curso === "" ? "Sin especificar" : curso;

const mensaje = `${nombreLimpio} tiene ${edadNumerica} años y está matriculada en ${cursoFinal}.`;

console.log(mensaje);