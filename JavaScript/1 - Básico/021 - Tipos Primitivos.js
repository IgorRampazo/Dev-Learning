/* 
   * Tipos Primitivos (Imutável)

      # String
      # Number
      # Boolean
      # Null
      # Undefined
      # BigInt (Novo)
      # Symbol (Novo)
*/

let nome = 'Igor'
nome[0] = 'J'
console.log(nome) // 'Igor'

/*
   * Referência (Mutável)

      # Array
      # Object
      # Function
*/

let a = [1, 2, 3];
let b = a;
console.log(a, b);

a.push(4);
console.log(a, b); // [1, 2, 3, 4] [1, 2, 3, 4]

a.pop();
console.log(a, b); // [1, 2, 3] [1, 2, 3]

// Objeto

let pessoa = {
    nome: 'Igor',
    idade: 28
};

let pessoa1 = pessoa;

pessoa.nome = 'João';
console.log(pessoa, pessoa1) // {nome: 'João', idade: 28} {nome: 'João', idade: 28}

// * Operador de Espalhamento (...)

let v1 = [1, 2, 3];
let v2 = [...v1]; // 'v1' foi copiado

v1.push(4);
console.log(v1, v2); // [1, 2, 3, 4] [1, 2, 3]

let p1 = {
   nome: 'Igor',
   idade: 28
}

let p2 = {...p1}

p1.nome = 'João';

console.log(p1, p2) // {nome: 'João', idade: 28} {nome: 'Igor', idade: 28}