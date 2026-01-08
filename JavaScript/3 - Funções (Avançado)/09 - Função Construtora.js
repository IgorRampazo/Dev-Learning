function Pessoa( nome, sobrenome, idade )
{
   this.nome = nome;
   this.sobrenome = sobrenome;
   this.idade = idade;

   this.nomeCompleto = function()
   {
      return `${this.nome} ${this.sobrenome}`;
   };
}

const p1 = new Pessoa( 1, 'Igor', 'Rampazo', 19 );
console.log(`O Aluno ${p1.nomeCompleto()} tem ${p1.idade} anos`);
// ? console.log(p1.id); // undefined