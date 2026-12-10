function matricular(nombre, edad, curso, modalidad, aceptaNormas) {
  const nombreLimpio = nombre.trim();
  const edadNumero = Number(edad);
  const cursoLimpio = curso.trim().toLowerCase();
  const modalidadLimpia = modalidad !== null && modalidad !== undefined
    ? modalidad.trim().toLowerCase()
    : "presencial";

  if (nombreLimpio === "") {
    console.log("Error: nombre obligatorio");
  } else if (edadNumero < 18) {
    console.log("Error: debes ser mayor de edad");
  } else if (cursoLimpio !== "javascript" && cursoLimpio !== "html") {
    console.log("Error: curso no válido");
  } else if (modalidadLimpia !== "presencial" && modalidadLimpia !== "online") {
    console.log("Error: modalidad no válida");
  } else if (aceptaNormas !== true) {
    console.log("Error: debes aceptar las normas");
  } else {
    console.log(`${nombreLimpio.toUpperCase()}, matrícula completada en ${cursoLimpio.toUpperCase()}. Modalidad: ${modalidadLimpia}.`);
  }
}

matricular("  ", "25", "javascript", "online", true);
matricular("Ane", "17", "javascript", "online", true);
matricular("Jon", "30", "python", "online", true);
matricular("Lucía", "22", "html", "distancia", true);
matricular("Mikel", "19", "html", null, false);
matricular("  Irati ", "21", " JAVASCRIPT ", null, true);