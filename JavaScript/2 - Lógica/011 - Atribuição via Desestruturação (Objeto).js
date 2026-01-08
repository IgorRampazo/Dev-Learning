const Pessoa = 
{
   ra: '102410364',
   nome: 'Igor',
   idade: 19,
   endereco: {
      rua: 'Rua dos Bobos',
      numero: 0,
      bairro: 'Jardim das Oliveiras',
      cep:
      {
         p1: '19180',
         p2: '000'
      }
   }
}

let {endereco} = Pessoa;
let {nome, idade} = Pessoa;
let {endereco: {rua, numero}} = Pessoa;

let {
   endereco: {
      cep: {p1, p2}
   }
} = Pessoa;

let {ra} = Pessoa;

console.log(endereco);
console.log(ra);
console.log(`Olá, meu nome é ${nome} e tenho ${idade} anos.`);
console.log(`Moro na rua ${rua}, número ${numero}. Meu CEP é ${p1}-${p2}.`);

function exibirNomeCompleto(nome, idade)
{
   
}