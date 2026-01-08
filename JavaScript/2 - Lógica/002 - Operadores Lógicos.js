// * Operadores Lógicos

let v1 = '1';
let v2 = 1;
let v3 = 3;

/* && -> AND -> E */
console.log(v3 > v2 && v1 === v2); // ! false
/* || -> OR -> OU */
console.log(v2 < v3 || v1 == v2); // * true
/* ! -> NOT -> NÃO */
console.log(!(v2 > v3)); // * true
/* ^ -> XOR -> OU EXCLUSIVO */
console.log(v2 < v3 ^ v1 == v2 ? true : false); // ! false

let user = 'igorrampazo7@gmail.com';
let password = 'senha123';

const pass = user == 'igorrampazo7@gmail.com' && password == 'senha123' ? true : false;
console.log(pass); // * true