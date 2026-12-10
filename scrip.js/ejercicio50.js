function comprobarAcceso(usuario, edad, codigo) {
bg  const usuarioNormalizado = usuario.trim().toLowerCase();
  
  const edadNumerica = Number(edad);
  
  if (usuarioNormalizado !== "admin") {
    console.log("Acceso denegado: usuario incorrecto");
  } else if (edadNumerica < 18) {
    console.log("Acceso denegado: menor de edad");
  } else if (codigo !== "JS2026") {
    console.log("Acceso denegado: código incorrecto");
  } else {
    console.log("Acceso concedido");
  }
}

// Llamadas de prueba
comprobarAcceso(" ADMIN ", "20", "JS2026");
comprobarAcceso("pepe", "20", "JS2026");
comprobarAcceso("admin", "16", "JS2026");
comprobarAcceso("admin", "25", "js2026");