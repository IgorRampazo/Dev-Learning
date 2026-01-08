const Pessoas = [
   {nome: 'Lucas', idade: 14},
   {nome: 'Maria', idade: 19},
   {nome: 'João', idade: 16},
   {nome: 'José', idade: 18},
   {nome: 'Pedro', idade: 15},
   {nome: 'Ana', idade: 22},
   {nome: 'Rafael', idade: 32},
   {nome: 'Julia', idade: 24},
   {nome: 'Luisa', idade: 21}
];

// ? Continue
//  * Continua p/ prox. interação.

for (const e of Pessoas) 
{
   const {nome, idade} = e;

   if (idade < 18)
      continue;
   else if (idade > 30)
      break;
   else
      console.log(`${nome} tem ${idade} anos`);
}