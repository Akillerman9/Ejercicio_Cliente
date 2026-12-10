function iniciarSesion(email, password, intentos) {
  const emailNormalizado = email.trim().toLowerCase();
  const intentosNum = Number(intentos);

  if (intentosNum >= 3) {
    console.log("Cuenta bloqueada");
  } else if (emailNormalizado !== "alumno@escuela.com") {
    console.log("Email incorrecto");
  } else if (password !== "javascript") {
    console.log("Contraseña incorrecta");
  } else {
    console.log("Acceso concedido");
  }
}

iniciarSesion(" ALUMNO@ESCUELA.COM ", "javascript", "2");
iniciarSesion("otro@escuela.com", "javascript", "1");
iniciarSesion("alumno@escuela.com", "JavaScript", "1");
iniciarSesion("cualquier@correo.com", "mal", "3");