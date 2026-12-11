const h3s = document.getElementsByTagName("h3");

const conSpread = [...h3s].map(h3 => h3.textContent.toUpperCase());
console.log(conSpread);

const conFrom = Array.from(h3s).map(h3 => h3.textContent.toUpperCase());
console.log(conFrom);