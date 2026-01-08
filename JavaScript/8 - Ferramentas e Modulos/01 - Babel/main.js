const nome = 'Igor';
const sobrenome = 'Rampazo';
const idade = 19;

const objeto = {
   nome, sobrenome, idade
};

const pessoa = { ...objeto };

console.log(pessoa);

class Carro
{
   constructor(nome, sobrenome)
   {
      this.nome = nome;
      this.sobrenome = sobrenome;
   }
}