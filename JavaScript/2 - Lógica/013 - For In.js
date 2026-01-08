let frutas = ['Uva', 'Pera', 'Maçã', 'Banana', 'Melancia'];

for (let i in frutas)
   console.log(`${i+1} -  ${frutas[i]}`);

const pessoas =
[
   {nome: 'José', idade: 30},
   {nome: 'Maria', idade: 25},
   {nome: 'João', idade: 35}
]

for (let i in pessoas)
{
   const {nome, idade} = pessoas[i];
   console.log(`${nome} tem ${idade} anos`);
}

console.log('---------- Foreach ---------');

pessoas.forEach(element =>
{
   const {nome, idade} = element;
   console.log(`${nome} tem ${idade} anos`);
})