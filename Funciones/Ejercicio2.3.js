const alumnos = [
  { nombre: "Ane", nota: 8 },
  { nombre: "Jon", nota: 4 }
];

const jon = alumnos.find(a => a.nombre === "Jon");
console.log(jon.nota); 

const alumno = alumnos.find(a => a.nombre === "Pedro");
console.log(alumno?.nota);

