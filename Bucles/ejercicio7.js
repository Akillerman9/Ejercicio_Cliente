const intentos = ["hola", "1234", "admin", "javascript123"];
const password = "javascript123";

let i = 0;
let acceso = false;

while (i < 3) {
  console.log("Intento " + (i + 1) + ": " + intentos[i]);
  if (intentos[i] === password) {
    acceso = true;
    break;
  }
  i++;
}

if (acceso) {
  console.log("Acceso concedido");
} else {
  console.log("Acceso bloqueado");
}