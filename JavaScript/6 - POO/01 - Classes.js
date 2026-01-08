class Pessoa
{
   constructor(nome, sobrenome, idade)
   {
      this.nome = nome;
      this.sobrenome = sobrenome;
      this.idade = idade;
   }

   apresentar()
   {
      console.log(`Nome: ${this.nome} ${this.sobrenome}, Idade: ${this.idade}`);
   }
}

const pessoa1 = new Pessoa('João', 'Silva', 30);

pessoa1.apresentar(); // Nome: João Silva, Idade: 30