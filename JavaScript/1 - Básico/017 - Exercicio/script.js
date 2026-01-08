let body = document.body;
let valor = parseFloat(prompt());

let raiz = `<p>Raiz quadrada: ${Math.sqrt(valor, 2)}</p>`;
let inteiro = `<p>É inteiro: ${Number.isInteger(valor)}</p>`;
let numero = `<p>É NaN: ${Number.isNaN(valor)}</p>`;
let redondo_cima = `<p>Arredondando para cima: ${Math.ceil(valor)}</p>`;
let redondo_baixo = `<p>Arredondando baixo: ${Math.floor(valor)}</p>`;
let duas_casas = `<p>Duas casas decimais: ${valor.toFixed(2)}</p>`;
let teste = Math.

body.innerHTML = `<b>Seu número é: ${valor}</b>` + raiz + inteiro + numero + redondo_cima + redondo_baixo + duas_casas;