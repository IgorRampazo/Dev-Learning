const Pessoas =
[
   {nome: 'João', idade: 31},
   {nome: 'Maria', idade: 23},
   {nome: 'José', idade: 53}
]

for (let value of Pessoas)
{
   const {nome, idade} = value;
   console.log(`Nome: ${nome}, Idade: ${idade}`);
}

Pessoas.forEach(function(e)
{
   const {nome, idade} = e
   console.log(`Nome: ${nome}, Idade: ${idade}`);
})