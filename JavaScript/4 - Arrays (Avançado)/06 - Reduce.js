let vet = [1, 2, 3, 4, 5];

let soma = vet.reduce((sum, item, index, array) => sum + item);
console.log(soma); // 15

let pares1 = vet.reduce((acc, item) => (item % 2 === 0 && acc.push(item), acc), []);

let pares2 = vet.reduce((acc, item) =>
{
   if (item % 2 === 0)
      acc.push(item);
   return acc;
}, []);

console.log(pares1); // [2, 4]
console.log(pares2); // [2, 4]

let nomes = ['Ana', 'Bia', 'Gui', 'Lia', 'Rafa'];

let nomesCA = nomes.reduce((acc, item) =>
{
   if (item.toLocaleLowerCase().includes('a'))
      acc.push(item);
   return acc;
}, []);

console.log(nomesCA); // ['Ana', 'Bia', 'Rafa']

let pessoas =
[
   { nome: 'Ana', idade: 23 },
   { nome: 'Bia', idade: 30 },
   { nome: 'Gui', idade: 28 },
   { nome: 'Lia', idade: 22 },
   { nome: 'Rafa', idade: 25 }
];

let pessoaMV = pessoas.reduce((acc, item) =>
{
   if (!acc || item.idade > acc.idade)
      acc = item;
   return acc;
});

console.log(pessoaMV);