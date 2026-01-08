// Manipulando o prototype de um objeto

function Produto(nome, preco)
{
   this.nome = nome;
   this.preco = preco;
}

Produto.prototype.desconto = function(percentual)
{
   this.preco -= this.preco * (percentual / 100);
}

Produto.prototype.aumento = function(percentual)
{
   this.preco += this.preco * (percentual / 100);
}

Produto.prototype.getInfo = function()
{
   return `Produto: ${this.nome}, Preço: R$${this.preco.toFixed(2)}`;
}

const p1 = new Produto("Camiseta", 50);
const p2 = new Produto("Calça", 100);

p1.desconto(10);
p2.aumento(10);

console.log(p1.getInfo()); // Produto: Camiseta, Preço: R$45.00
console.log(p2.getInfo()); // Produto: Calça, Preço: R$110