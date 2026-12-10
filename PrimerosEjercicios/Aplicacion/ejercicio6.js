const anunciosVenta = document.querySelectorAll('[data-categoria="venta"]');
anunciosVenta.forEach(anuncio => {
  anuncio.classList.add('marcado');
});