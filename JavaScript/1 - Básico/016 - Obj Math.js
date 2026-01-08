let n1 = 4;
let n2 = 2;
let n3 = 3.154866;
let vn = [1, 2, 3, 9, 5]
let max = 10
let min = 5

// Calculando a raiz quadrada
let raiz_quadrada = Math.sqrt(n1, n2);
// Calculando a exponenciação
let exponenciacao = Math.pow(n1, n2);
// Arredondando para baixo
let arredondado_baixo = Math.floor(n3);
// Arredondando para cima
let arredondado_cima = Math.ceil(n3);
// Arredondando para o mais próximo
let arredondado_proximo = Math.round(n3);
// Pegando o maior numero de uma lista
let maior = Math.max(...vn);
// Pegando o menor numero de uma lista
let menor = Math.min(...vn);
// Pegando um valor aleatorio
let valor = Math.round(Math.random() * (max - min) + min);

console.log(`A raiz quadrada de ${n1} no indice ${n2} é: ${raiz_quadrada}`);
console.log(`${n1} elevado ao expoente ${n2} é: ${exponenciacao}`);
console.log(`O valor ${n3} arredondado para baixo e: ${arredondado_baixo}`);
console.log(`O valor ${n3} arredondado para cima e: ${arredondado_cima}`);
console.log(`O valor ${n3} arredondado para o mais próximo é: ${arredondado_proximo}`);
console.log(`O maior valor da lista é: ${maior}`);
console.log(`O maior valor da lista é: ${menor}`);
console.log(`O valor gerado aleatoriamente é: ${valor}`);