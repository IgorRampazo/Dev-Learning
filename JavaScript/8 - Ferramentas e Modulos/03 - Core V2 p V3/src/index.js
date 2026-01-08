import age from './type.js'

let nome = 'Igor';
let nascimento = 2005;
let frase = `Olá ${nome}, e eu tenho ${age(nascimento, new Date().getFullYear())} anos`;
console.log(frase);