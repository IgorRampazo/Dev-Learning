class ControleRemoto
{
   #tv;
   #ligado;
   #volume;

   constructor(tv)
   {
      this.#tv = tv;
      this.#ligado = false;
      this.#volume = 0;
   }

   // Métodos de Instância
   // São métodos que operam sobre instâncias específicas da classe

   get_tv() {  return this.#tv; }
   get_ligado() { return this.#ligado; }
   get_volume() { return this.#volume; }

   set_tv(tv) { this.#tv = tv; }
   set_ligado(ligado) { this.#ligado = ligado; }
   set_volume(volume) { this.#volume = volume; }

   get_info()
   {
      return `\nTV: ${this.#tv}, Ligado: ${this.#ligado}, Volume: ${this.#volume}\n`;
   }

   ligar()
   {
      if (this.#ligado)
         return;
      
      this.#ligado = true;
   }

   desligar()
   {
      if (!this.#ligado)
         return;

      this.#ligado = false; 
   }

   aumentar_volume()
   {
      if (!this.#ligado)
         return;

      this.#volume++;
   }

   diminuir_volume()
   {
      if (!this.#ligado)
         return;

      this.#volume--;
   }

   // Métodos Estáticos
   // São métodos que operam na classe em si, e não em instâncias específicas
   static trocarPilha()
   {
      console.log("Pilha trocada com sucesso!");
   }
}

const controle = new ControleRemoto("LG");

console.clear();
controle.ligar();
controle.aumentar_volume();
controle.aumentar_volume();
controle.aumentar_volume();
controle.diminuir_volume();
console.log(controle.get_info());
controle.desligar();
controle.aumentar_volume(); // Não faz nada, pois o controle está desligado
console.log(controle.get_info());
// Chamada do método estático
ControleRemoto.trocarPilha(); // Chamada do método estático
// Exempo com o Math
console.log(Math.PI); // Acesso a uma propriedade estática
console.log(Math.sqrt(16)); // Chamada de um método estático
console.log(Math.random()); // Chamada de um método estático