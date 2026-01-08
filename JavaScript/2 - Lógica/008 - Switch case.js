const data = new Date();

let diaDaSemana = data.getDay();

switch (diaDaSemana)
{
   case 0: console.log('Domingo'); break;
   case 1: console.log('Segunda-feira'); break;
   case 2: console.log('Terça-feira'); break;
   case 3: console.log('Quarta-feira'); break;
   case 4: console.log('Quinta-feira'); break;
   case 5: console.log('Sexta-feira'); break;
   case 6: console.log('Sábado'); break;
   default: console.log('Erro: Dia da semana inválido.'); break;
}

let daysOfWeek = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const getDayOfWeek = (day) => { return daysOfWeek[day]; };

console.log(`Hoje é ${getDayOfWeek(diaDaSemana)}.`);