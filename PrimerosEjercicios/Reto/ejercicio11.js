const conTagName = document.getElementsByTagName('li');
const conQuery = document.querySelectorAll('li');

console.log('TagName:', conTagName.length);
console.log('QuerySelectorAll:', conQuery.length);

const nuevo = document.createElement('li');
nuevo.innerHTML = '<h3>Nuevo anuncio</h3>';
document.querySelector('ul').appendChild(nuevo) ;

console.log('TagName tras añadir:', conTagName.length);
console.log('QuerySelectorAll tras añadir:', conQuery.length);