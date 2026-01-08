let pessoas =
[
   { nome: 'João', idade: 20 },
   { nome: 'Maria', idade: 25 },
   { nome: 'Pedro', idade: 30 },
   { nome: 'Ana', idade: 22 },
   { nome: 'Lucas', idade: 28 }
]

pessoas.forEach((p, i) =>
{
   console.log(`#${i+1} Nome: ${p.nome}, Idade: ${p.idade}`);
});