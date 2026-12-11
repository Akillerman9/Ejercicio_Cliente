const notas = [5, 7, 10, 4, 8, 6];

console.log(notas.some(n => n === 10)); 
console.log(notas.every(n => n >= 5)); 
console.log(notas.find(n => n >= 7)); 