const pessoas =
[
   {id: 1, nome: 'João', idade: 30},
   {id: 2, nome: 'Maria', idade: 25},
   {id: 3, nome: 'Pedro', idade: 35}
]

const novaPessoas = new Map()

pessoas.forEach(pessoas =>
{
   novaPessoas.set(pessoas.id, pessoas);
});

console.log(novaPessoas);