let vet = [1, 2, 3, 4, 5];

vet = vet.map((item, index) =>
{
   console.log(`Item: ${item}, Índice: ${index}`)
   return item * 2;
});

console.log(vet);

vet = vet.map((item, index) =>
{
   return 0;
});

console.log(vet);

let pessoas =
[
   { nome: 'João', idade: 20 },
   { nome: 'Maria', idade: 25 },
   { nome: 'José', idade: 30 },
   { nome: 'Ana', idade: 22 },
   { nome: 'Pedro', idade: 28 }
];

p1 = pessoas.map((pessoa, index) => pessoa.nome);
p2 = pessoas.map((pessoa, index) => ({ nome: pessoa.nome }));
p3 = pessoas.map((pessoa, index) => ({ id: index, nome: pessoa.nome }));

console.log(p1);
console.log(p2);
console.log(p3);