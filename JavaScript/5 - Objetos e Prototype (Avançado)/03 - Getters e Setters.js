function Produto(nome, preco, estoque)
{
   /* this.nome = nome;
   this.preco = preco;
   this.estoque = estoque; */

   Object.defineProperty(this, 'estoque',
   {
      enumerable: true,    // Exibe a chave
      value: estoque,      // Valor da chave
      writable: false,     // Pode ser alterado
      configurable: false,  // Pode ser configurado

      get: function() { return estoque; },
      
      set: function(valor)
      {
         estoque = (Number.isInteger(valor) && valor >= 0) ? valor : estoque;
      }
   });

   Object.defineProperties(this,
   {
      nome: { enumerable: true, value: nome, writable: true, configurable: false },
      preco: { enumerable: true, value: preco, writable: true, configurable: true }
   });
}

const p1 = new Produto('Camiseta', 20, 3);
console.log(p1);