/* TODO: Declaração de função (function hoisting) */
function somar(n1, n2) {
   return n1 + n2;
} console.log(8 + 5); // ? Poderia ser chamado antes da função tbm.

// * First-class Object (objetos de primeira classe).
// Function Expression //? (variável = function() {...})
const soma = function(n1, n2) { return n1 + n2 };
console.log(soma(7, 1));

// Arrow Function
const subtrair = (n1, n2) => n1 - n2;
console.log(subtrair(8, 2));

// Dentro de um objeto
const math = 
{
   sum(list)
   {
      let soma = 0;
      for (let i = 0; i < list.length; i++) 
         soma += list[i];
      return soma;
   }
}

console.log(math.sum([1, 2, 3, 4, 5]));