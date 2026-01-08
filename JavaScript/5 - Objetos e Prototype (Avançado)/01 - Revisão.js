function Pessoa(nome, idade)
{
   this.nome = nome;
   this.idade = idade;

   this.falar = function(nome, idade)
   {
      console.log(`Olá, meu nome é ${nome || this.nome} e tenho ${idade || this.idade} anos.`);
   }
}

const p1 = new Pessoa('João', 20);
p1.falar();
p1.falar('Maria', 25);

const Carro =
{
   marca: 'Fusca',
   ano: 1969,
   
   descrever: function()
   {
      console.log(`Este carro é um ${this.marca} do ano ${this.ano}.`);
   }
}