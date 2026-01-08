let a = 'A';
let b = 'B';
let c = 'C';

// Solução 1

// let aux = a;
// a = b;
// b = c;
// c = aux;

// Solução 2

[a, b, c] = [c, b, a];

console.log(a, b, c);