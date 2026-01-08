function Pessoa(nome, sobrenome)
{
   this.nome = nome;
   this.sobrenome = sobrenome;

   this.getNomeCompleto = function()
   {
      return `${this.nome} ${this.sobrenome} internal`; // ? Prioridade maior que o prototype
   };
}

Pessoa.prototype.getNomeCompleto = function()
{
   return `${this.nome} ${this.sobrenome} prototype`; // ! Caso não exista o método no objeto, ele busca no prototype
}

const p1 = new Pessoa("João", "Silva");
const p2 = new Pessoa("Maria", "Oliveira");

console.dir(p1);
console.dir(p2);

console.log(p1.getNomeCompleto()); // João Silva internal
console.log(p2.getNomeCompleto()); // Maria Oliveira internal

console.log(p1.__proto__.getNomeCompleto.call(p1)); // João Silva prototype
console.log(p2.__proto__.getNomeCompleto.call(p2)); // Maria Oliveira prototype