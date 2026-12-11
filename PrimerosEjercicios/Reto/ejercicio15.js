function siguiente(li) {
  const todos = Array.from(document.querySelectorAll('li'));
  const indice = todos.indexOf(li);
  if (indice === todos.length - 1) {
    return todos[0];
  }
  return todos[indice + 1];
}

console.log(siguiente(document.querySelector('li')));