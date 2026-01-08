/*
   * Curto Circuito

   - Quando o JS determina o valor final de uma expressão sem precisar avalisar todos operandos.
*/

let v1 = false;
let v2 = true;

console.log(v1 && v2); // * false

function say()
{
   console.log('Hello!');
}

let ativarFuncao = true;

console.log(ativarFuncao && say());