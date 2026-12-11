function calcularCompra(precio, cantidad, esSocio, codigoDescuento) {
  const precioNum = Number(precio);
  const cantidadNum = Number(cantidad);
  const precioInicial = precioNum * cantidadNum;

  let descuento;
  if (codigoDescuento === "PROMO10") {
    descuento = 10;
  } else if (esSocio === true) {
    descuento = 5;
  } else {
    descuento = 0;
  }

  const precioFinal = precioInicial - (precioInicial * descuento / 100);

  console.log(`Precio inicial: ${precioInicial}€`);
  console.log(`Descuento aplicado: ${descuento}%`);
  console.log(`Precio final: ${precioFinal}€`);
}

calcularCompra("50", "3", true, "PROMO10");
calcularCompra("100", "2", true, "");
calcularCompra("25", "4", false, "PROMO10");
calcularCompra("30", "2", false, "");