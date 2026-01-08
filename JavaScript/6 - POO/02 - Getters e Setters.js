class Carro
{
   constructor(marca, modelo, ano)
   {
      this._marca = marca; // Atributo privado
      this._modelo = modelo; // Atributo privado
      this._ano = ano; // Atributo privado
      this._velocidade = 0; // Atributo privado
   }

   // Getters
   get marca() { return this._marca; }
   get modelo() { return this._modelo; }
   get ano() { return this._ano; }
   get velocidade() { return this._velocidade; }
   // Setters
   set marca(marca) { this._marca = marca; }
   set modelo(modelo) { this._modelo = modelo; }
   set ano(ano) { this._ano = ano; }
   set velocidade(velocidade) { this._velocidade = velocidade; }

   acelerar(){ this._velocidade < 100 ? this._velocidade++ : this._velocidade = 100; }
   desacelerar(){ this._velocidade > 0 ? this._velocidade-- : this._velocidade = 0; }
}

const carro1 = new Carro('Toyota', 'Corolla', 2020);

for (let i = 0; i < 200; i++)
   carro1.acelerar();

carro1.desacelerar();
carro1.desacelerar();

console.log(`Marca: ${carro1.marca}, Modelo: ${carro1.modelo}, Ano: ${carro1.ano}, Velocidade: ${carro1.velocidade} km/h`);

carro1._velocidade = 150; // Acesso direto ao atributo privado (não recomendado)
console.log(`Velocidade alterada diretamente: ${carro1.velocidade} km/h`); // Acesso direto ao atributo privado (não recomendado)

class Pessoa {
   #_nome;
   #_idade;

   constructor(nome, idade) {
      this.#_nome = nome;
      this.#_idade = idade;
   }

   // Getter(s)
   getNome() { return this.#_nome; }
   getIdade() { return this.#_idade; }

   // Setter(s)
   setNome(nome) { this.#_nome = nome; }
   setIdade(idade) { if (idade >= 0) this.#_idade = idade; }
}

const p = new Pessoa("João", 30);

// Uso correto dos getters/setters como propriedades
console.log(p.getNome()); // João
p.setNome("Maria");
console.log(p.getNome()); // Maria

// Acesso direto não funciona:
// console.log(p.#nome);  // ❌ SyntaxError: Private field '#nome' must be declared in an enclosing class
// p.#nome = "Pedro";     // ❌ Também não é permitido