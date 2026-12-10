function f_var() {
  console.log(total);
  var total = 10;
}
f_var();

function f_let() {
  let total = 10;
  console.log(total);
}
f_let();

console.log("Con var imprime undefined porque var hace hoisting: la declaración se eleva al inicio pero la asignación no.");
console.log("Con let imprime 10 correctamente porque let no hace hoisting de la misma forma y respeta el orden del código.");