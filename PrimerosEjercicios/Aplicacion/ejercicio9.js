let anuncio = document.querySelector('li');
while (anuncio) {
  console.log(anuncio.querySelector('h3').textContent);
  anuncio = anuncio.nextElementSibling;
}