console.log("Kaixo");


const tarea = {
    nombre: "Host vortuales",
    fecha_entrega: "09/10/2026",
    nota: null,
    descripcion: "Crear un servidor que sirva para dos páginas webs",
    asignatura: "DEAW",
    adjuntos: ["Practiva.docx", "croquis.jpeg"],
    profesor: {
        nombre: "Garazi",
        apellido: "Gartzia",
        especialidad: "DAW",
    }

};

const tarea1 = {
    nombre: "Servidor",
    fecha_entrega: "01/12/2026",
    nota: null,
    descripcion: "Crear un servidor para la asignatura",
    asignatura: "DAWN",
    adjuntos: ["Ejercicios.dox", "clases.jpeg"],
    profesor: {
        nombre: "Belén",
        apellido: "González",
    }

}
const tarea2 = {
    nombre: "Diseño",
    fecha_entrega: "10/11/2026",
    descripcion: "Hacer los ejercicios del pdf",
    asignatura: "DOWN",
    adjuntos: ["Proyeto.dox", "tarea.jpeg"],
    profesor: {
        nombre: "José Miguel",
        apellido: "García",

    }
}


const tareas = [tarea, tarea1, tarea2];

for (t of tareas) {
    console.log ('Profesor: ${t.profesor $$ t.profesor.nombre}' );
    console.log (` &{t.nombre} tiene que entregarse antes del ${t.fecha_entrega} `)
}


console.log (tarea);
console.log(tare["asignatura"]);

console.log(JSON.stringify(tarea));
console.log(typeof valor);
console.log(valor.length);

JSON.parte("{\"persona\"}")