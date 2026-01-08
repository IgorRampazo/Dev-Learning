/* 
   * Redeclaração:
       - Var permite redeclarar a variável
       - Let não permite redeclarar a variável
*/

console.log('\nRedeclaração: -----------------------------\n');

var nome = 'Lucas';
let nome2 = 'Maria';
var nome = 'João';
// let nome2 = 'Pedro'; // ? Erro: Variável já declarada.

console.log(nome); // Output: Maria

/* 
   * Escopo:
       - Var tem escopo global e de função
       - Let tem escopo global, de função e de bloco
*/

console.log('\nEscopo: -----------------------------\n');

var sobrenome = 'Silva';
let sobrenome2 = 'Oliveira';

if (true)
{
   let sobrenome2 = 'Pereira';
   var sobrenome = 'Santos';
}

console.log(sobrenome); // Output: Santos
console.log(sobrenome2); // Output: Oliveira

/* 
   * Hoisting:
       - Var - A declaração da variável é elevada ao topo do escopo
       - Let - A declaração da variável não é elevada ao topo do escopo
*/

console.log('\nHoisting: -----------------------------\n');

console.log(idade); // Output: undefined
var idade = 25;