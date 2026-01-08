let vet = [1, 2, 3, 4, 5];

let pares = vet.filter(valor => valor % 2 === 0)
let impares = vet.filter(valor => valor % 2 !== 0)

console.log(pares);
console.log(impares);

let primos = [2, 3, 5, 7, 11, 13];

const filtrados = primos.filter((valor, indice, array) =>
{
   console.log(`Valor: ${valor}, Índice: ${indice}, Array: ${array}`);
   return valor > 5;
})

console.log(filtrados);

let pessoas =
[
   { nome: 'João', idade: 25 },
   { nome: 'Maria', idade: 30 },
   { nome: 'José', idade: 20 },
   { nome: 'Ana', idade: 22 },
   { nome: 'Pedro', idade: 28 }
]

let pessoas5MLetras = pessoas.filter(pessoa => pessoa.nome.length >= 5);
let pessoasM25Anos = pessoas.filter(function(pessoa)
{
   return pessoa.idade >= 25;
});

console.log(pessoas5MLetras);
console.log(pessoasM25Anos);