// uso de aspas dentro de apostrofo
let aspas_as_apostrofo = 'eita "porra"';
// uso de apostrofo dentro de aspas
let apostrofo_as_aspas = "eita 'porra'";
// uso de aspas dentro de aspas c/ escape
let aspas_as_aspas = "eita \"porra\"";
// uso de apostrofo dentro de apostrofo c/ escape
let apostrofo_as_apostrofo = 'eita \'porra\'';

console.log(`${aspas_as_apostrofo}\n${apostrofo_as_aspas}\n${aspas_as_aspas}\n${apostrofo_as_apostrofo}`);

//////////////
console.log('---------------------------------');
//////////////

// "String Vetor char"

/*
  *  ---------
  *  |i|g|o|r|
  *  |0|1|2|3|
  *  ---------
*/

let nome = 'Igor';

for (let i = 0; i < nome.length; i++)
{
   nome[i] = nome[i].toUpperCase;
   console.log(`*${nome[i]}*`);
}

//////////////
console.log('---------------------------------');
//////////////

/* Achar indice de um char no texto */
console.log('Igor'.lastIndexOf('g'));

/* Validar um texto com RegEx */
console.log('Igor'.match(/[a-z]/g)); // Retorna os indices c/ char minusculos no texto;

let RgE_Txt = /[a-zA-z]/g;
let RgE_Num = /[0-9]/g;
let RgE_Esp = /[!@#$%^&*]/g;

let senha = 'senha123@'

if (RgE_Txt.test(senha) && RgE_Num.test(senha) && RgE_Esp.test(senha) && senha.length >= 6)
   console.log('Senha Valida');
else
   console.log('Senha Invalida');

/* Pesquisar dentro do texto */
let texto = 'O rato roeu a roupa do rei de roma';
console.log(texto.search('rei'));

/* Substituir texto */

console.log(texto.replace('rei', 'rainha').replace('do', 'da'));

/* Separar texto */
console.log(texto.split(' '));

/* Recortar texto */
console.log(texto.slice(2, 6));

/* Maiusculo */
console.log('Igor'.toUpperCase());
/* Minusculo */
console.log('Igor'.toLowerCase());