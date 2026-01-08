const cond = (valor) => valor % 2 === 0;

let numeros1 = [1, 2, 3, 4, 5];
let numeros2 = [0, 2, 4, 6, 8];

let result1 = numeros1.every(cond);
let result2 = numeros2.every(cond);

console.log(result1); // false
console.log(result2); // true