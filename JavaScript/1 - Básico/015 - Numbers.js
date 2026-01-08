let n1 = 5;
let n2 = 5.5;
let num_flt = 3.14159;
let str = 'string';

console.log(`${n1.toString() + n2.toString()}`);
console.log(`Valor de PI: ${num_flt.toFixed(2)}`);

console.log(`Este número(${n1}) é inteiro? ${Number.isInteger(n1)}`);
console.log(`Este número(${n2}) é inteiro? ${Number.isInteger(n2)}`);

let sum = n1 * str;
(Number.isNaN(sum)) ? console.log('Cálculo Inválido') : console.log(`Soma: ${sum}`);