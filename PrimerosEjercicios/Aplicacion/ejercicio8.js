const portatil = Array.from(document.querySelectorAll('h3')).find(h3 => h3.textContent === 'Vendo portátil');
const li = portatil.closest('li');
console.log(li.dataset.categoria);