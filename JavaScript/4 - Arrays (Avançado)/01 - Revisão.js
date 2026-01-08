let vetor = [1, 2, 3, 4, 5];
let matriz = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

const sum = (vet) => vet.reduce((acc, el) => acc + el, 0);
const sumMatrix = (mat) => sum(mat.map(sum));

console.log(sum(vetor));
console.log(sumMatrix(matriz));

const med = (vet) => vetor.reduce((sum, el) => sum + el, 0) / vet.length;
console.log(med(vetor));

delete vetor[4]; // esvazia a posição no vetor
console.log(vetor);

vetor.pop(); // remove o último elemento do vetor
console.log(vetor);

vetor.push(5); // adiciona um elemento no final do vetor
console.log(vetor);

vetor.shift(); // remove o primeiro elemento do vetor
console.log(vetor);

vetor.unshift(1); // adiciona um elemento no início do vetor
console.log(vetor);

let pares = vetor.filter((el) => el % 2 === 0); // filtra os elementos pares
console.log(pares);

Array.prototype.sum = function() 
{
   let total = 0;
   for (let i = 0; i < this.length; i++)
      total += this[i];
   
   return total;
};

let vetorSoma = [1, 2, 3, 4, 5];
let total = vetorSoma.sum();
console.log(total);

let vetor2 = [1, 2, 3, 4, 5];
vetorAux = vetor2.slice(0, 3);
console.log(vetorAux);

let nome = "Igor Fernando";
let nomes = nome.split(" ");
console.log(nomes);

let nomeComp = " Igor Fernando ";
let nomeTrim = nomeComp.trim();
console.log(nomeTrim);