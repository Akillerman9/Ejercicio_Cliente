const el = document.getElementById("noExiste");
console.log(el);
console.log(el?.textContent ?? "Elemento no encontrado");