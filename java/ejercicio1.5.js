function crearUsuario(nombre, rol = "alumno", activo = true) {
  const estado = activo ? "activo" : "inactivo";
  return `Usuario: ${nombre} | Rol: ${rol} | Estado: ${estado}`;
}

console.log(crearUsuario("Ana"));
console.log(crearUsuario("Luis", "profesor"));
console.log(crearUsuario("Carlos", undefined, false));