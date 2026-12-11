function buscarAnuncios(categoria) {
  const anuncios = document.querySelectorAll(`li[data-categoria="${categoria}"]`);
  return Array.from(anuncios).map(li => li.querySelector('h3').textContent);
}

console.log(buscarAnuncios('venta'));
console.log(buscarAnuncios('inexistente'));