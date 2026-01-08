// ECMAScript - Padronização da Linguagem Js criado pela ECMA International (ES6)

// * * * Var  VS  Let * * * //

/* 
      * Escopo:
         - Possui escopo de função ou global, ou seja, é acessível apenas dentro da função onde foi declarada ou no escopo global.
*/

if (true)
{
   var a = 1;
   let b = 2;
}

try {
   console.log(`Valor de 'a': ${a}`);
   console.log(`Valor de 'b': ${b}`);
} 
catch (error) {
   console.log(`Erro: ${error}`);
}

/* 
      * Re-Declaração
         - Var permite a re-declaração na mesma função ou escopo global, já Let não.
*/

var c = 3;
var c = 4;

let d = 5;
// let d = 6; // Erro: Identifier 'd' has already been declared / Variável já declarada.

console.log(`Valor de 'c': ${c}`);
console.log(`Valor de 'd': ${d}`);

/* 
      * Objeto Global
         - Var declarada no escopo global tornam-se propriedades do objeto global, enquanto Let não.
*/

var e = 7;
console.log(window.e);

let f = 8;
console.log(window.f); // Erro: Undefined

/* 
      * Elevação (Hoisting)
         - Var é elevada ao topo do escopo com um valor 'undefined', enquanto Let não.
*/

console.log(c);
var c = 10;

console.log(d);
// let d = 20; // Erro: Cannot access 'd' before initialization