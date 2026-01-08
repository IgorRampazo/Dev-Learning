// Herança em JavaScript
// Herança é o mecanismo que permite que um objeto herde propriedades e métodos de outro objeto.

// O Produto é a classe base.
function Produto(nome, preco)
{
   this.nome = nome;
   this.preco = preco;
}

Produto.prototype.aumento = function(percentual)
{
   this.preco += this.preco * (percentual / 100);
}

Produto.prototype.desconto = function(percentual)
{
   this.preco -= this.preco * (percentual / 100);
}

// Camiseta é uma classe derivada que herda de Produto.
function Camiseta(nome, preco, cor)
{
   Produto.call(this, nome, preco);
   this.cor = cor;

   Object.defineProperty(this, 'estoque',
   {
      enumerable: true,
      configurable: false,

      get: function() { return estoque; },
      set: function(valor) { estoque = valor; }
   });
}

Camiseta.prototype = Object.create(Produto.prototype);

const c1 = new Camiseta("Camiseta", 50, "Preta");

Camiseta.prototype.aumento = function(percentual)
{
   this.preco += this.preco * (percentual / 100);
   this.preco += 5;
}

c1.aumento(10);
c1.desconto(10);

console.log(c1); // Camiseta { nome: 'Camiseta', preco: 54.5, cor: 'Preta', estoque: 100 }