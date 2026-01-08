// Factory Functions -> Funções que retornam objetos.
// Constructor -> Função construtora

function Pessoa(nome, sobrenome, altura, peso)
{
   return {
      nome,
      sobrenome,
      altura,
      peso,

      get nomeCompleto()
      {
         return `${this.nome} ${this.sobrenome}`;
      },

      // set (setter)
      set nomeCompleto(valor)
      {
         valor = valor.split(' ');
         this.nome = valor.shift();
      },

      falar(assunto)
      {
         return `${this.nome} ${this.sobrenome} está falando: ${assunto}.`;
      },

      // get (getter) -> transforma a função/método em uma propriedade
      get imc()
      {
         const imc = this.peso / (this.altura ** 2);
         return imc.toFixed(2);
      }
   }
}

const p1 = Pessoa('Igor', 'Rampazo', 1.74, 58);
console.log(p1.falar('Oi'));
console.log(p1.imc);
console.log(p1.nomeCompleto);
p1.nomeCompleto = 'Teste Rampazo';
console.log(p1.nomeCompleto);