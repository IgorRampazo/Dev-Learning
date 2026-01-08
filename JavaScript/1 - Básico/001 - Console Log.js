/* console.log() -> "Exibe menssagens no console" */

let n = 18;
console.log('Hello "world!"'); // Usado quando quer inserir Aspas dentro.
console.log("Hello 'world!'"); // Usado quando quer inserir Apostrofo dentro
console.log(`'Hello' "world"! ${n}x`); // Usado para usar Template String e inserir Aspas/Apostrofo dentro

/* console.table() -> "Exibe dados em formato de Tabela" */
let dados_1 = [
   { name: 'Igor', idade: '18'},
   { name: 'Maria', idade: '25'},
   { name: 'João', idade: '30'},
   { name: 'Pedro', idade: '20'}
];

let dados_2 = ["igor", "Maria", "João", "Pedro"]

console.table(dados_1);