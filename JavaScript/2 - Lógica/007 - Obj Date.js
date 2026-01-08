const zeroAEsquerda = (num) => num < 10 ? `0${num}` : num;

const data = new Date()

let semana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
let dia = zeroAEsquerda(data.getDate());
let mes = zeroAEsquerda((data.getMonth() + 1));
let ano = zeroAEsquerda(data.getFullYear()); 
let hora = zeroAEsquerda(data.getHours());
let min = zeroAEsquerda(data.getMinutes());
let seg = zeroAEsquerda(data.getSeconds());
let diaSemana = semana[data.getDay()];

console.log(`${hora}:${min}:${seg}`);
console.log(`${dia}/${mes}/${ano}`);
console.log(diaDaSemana)