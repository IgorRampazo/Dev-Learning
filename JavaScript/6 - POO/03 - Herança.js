class Dispositivo
{
   #nome;
   #marca;
   #modelo;
   #bateria;
   #status;

   constructor(nome, marca, modelo, bateria)
   {
      this.#nome = nome;
      this.#marca = marca;
      this.#modelo = modelo;
      this.#bateria = bateria;
      this.#status = false;
   }

   get_nome() { return this.#nome; }
   get_marca() { return this.#marca; }
   get_modelo() { return this.#modelo; }
   get_bateria() { return this.#bateria; }
   get_status() { return this.#status; }

   set_nome(nome) { this.#nome = nome; }
   set_marca(marca) { this.#marca = marca; }
   set_modelo(modelo) { this.#modelo = modelo; }
   set_bateria(bateria) { this.#bateria = bateria; }

   get_info()
   {
      return `\nDispositivo: ${this.#nome}\nMarca: ${this.#marca}\nModelo: ${this.#modelo}\nBateria: ${this.#bateria}\nStatus: ${this.#status ? 'Ligado' : 'Desligado'}\n`;
   }

   ligar()
   {
      if (this.#status)
         return;

      this.#status = true;
      console.log(`${this.#nome} está ligado.`);
   }

   desligar()
   {
      if (!this.#status)
         return;

      this.#status = false;
      console.log(`${this.#nome} está desligado.`);
   }
}

class Smartphone extends Dispositivo
{
   #OS;

   constructor(nome, marca, modelo, bateria, OS)
   {
      super(nome, marca, modelo, bateria);
      this.#OS = OS;
   }

   get_OS() { return this.#OS; }

   ligar()
   {
      if (this.get_bateria() <= 0)
      {
         console.log("Bateria insuficiente para ligar o dispositivo.");
         return;
      }

      super.ligar();
   }

   get_info()
   {
      return `${super.get_info()}Sistema Operacional: ${this.#OS}\n`;
   }
}

// Testando
const celular = new Smartphone("Celular", "Samsung", "Galaxy S21", 100, "Android 11");
console.log(celular.get_info());
celular.ligar();
celular.set_marca("Apple");
// celular.marca = "Xiaomi"; // Isso não funcionará, pois a propriedade é privada
console.log(celular.get_info());
celular.desligar();
console.log(celular.get_info());