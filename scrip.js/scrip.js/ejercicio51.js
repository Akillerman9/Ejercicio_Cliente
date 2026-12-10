function procesarReserva(nombre, edad, tieneAutorizacion, descuento) {
  const nombreLimpio = nombre.trim().toUpperCase();
  const edadNumerica = Number(edad);
  const descuentoFinal = (descuento === null || descuento === undefined) ? 0 : descuento;

  const esMayorDeEdad = edadNumerica >= 18;
  const esMenorConAutorizacion = (edadNumerica === 16 || edadNumerica === 17) && tieneAutorizacion === true;

  if (esMayorDeEdad || esMenorConAutorizacion) {
    console.log(`Reserva aceptada para ${nombreLimpio}. Descuento: ${descuentoFinal}%`);
  } else {
    console.log(`Reserva denegada para ${nombreLimpio}.`);
  }
}

procesarReserva("  aNe  ", "17", true, null);
procesarReserva("  Jon ", "15", true, 20);
procesarReserva("  lucia", "18", false, 0);
procesarReserva("PEDRO  ", "17", false, null);