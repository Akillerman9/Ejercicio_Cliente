function comprobarUsuario(usuario) {
  const usuarioLimpio = usuario.trim();

  if (usuarioLimpio === "") {
    console.log("Error: usuario vacío");
    return;
  }

  if (usuarioLimpio.includes(" ")) {
    console.log("Error: el usuario no puede contener espacios");
    return;
  }

  if (usuarioLimpio.toLowerCase() === "admin") {
    console.log("Error: nombre reservado");
    return;
  }

  console.log(`Usuario ${usuarioLimpio.toUpperCase()} aceptado`);
}

comprobarUsuario("   ");
comprobarUsuario("  ana maria ");
comprobarUsuario(" ADMIN ");
comprobarUsuario(" profesor_js ");