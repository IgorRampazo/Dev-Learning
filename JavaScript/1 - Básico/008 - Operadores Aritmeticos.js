let n1 = 10; // Alterado para 'let'
let n2 = 5; // Alterado para 'let'

/* Soma (+) */
let soma = n1 + n2;
console.log(soma);
/* Subtração (-) */
let subtracao = n1 - n2;
console.log(subtracao);
/* Multiplicação (*) */
let multiplicacao = n1 * n2;
console.log(multiplicacao);
/* Divisão (/) */
let divisao = n1 / n2;
console.log(divisao);
/* Potenciação (**) */
let potencia = n1 ** n2;
console.log(potencia);
/* Resto de Divisão (%) */
let resto = n1 % n2;
console.log(resto);

/* 
   *| Prioridade                      |
   *| --------------------------------|
   *| Ordem "()"                      |
   *| Exponenciação (**)              |
   *| Multiplicação / Divisão / Resto |
   *| Adição e Subtração              |
   *| ------------------------------- |
*/

/* Incremento (++) */
n1++;
console.log(n1);
/* Decremento (--) */
n2--;
console.log(n2);

/* Operadores de Atribuição */
let a = 10;
let b = 5;

a += b;
console.log(a); // a = a + b
a -= b;
console.log(a); // a = a - b
a *= b;
console.log(a); // a = a * b
a /= b;
console.log(a); // a = a / b

console.log(typeof a);