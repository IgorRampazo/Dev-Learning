class CPF
{
   #cpf;

   constructor(cpf)
   {
      this.set(cpf);
   }

   get = () => this.#cpf;
   set = (cpf) => this.#cpf = [11, 14].includes(cpf.length) ? cpf : '000.000.000-00';

   #digit(arr, n)
   {
      const soma = arr.reduce((acc, v, i) => acc + v * (n - i), 0);  // Soma os produtos dos dígitos pelos pesos
      const r = soma % 11;                                           // Calcula o resto da divisão por 11
      return r < 2 ? 0 : 11 - r;                                     // Retorna o digito desejado
   }

   ok()
   {
      const c = this.#cpf.replace(/\D+/g, '').split('').map(Number); // Remove caracteres não numéricos e converte para números

      if (c.length !== 11)
         return false;

      const base = c.slice(0, 9);
      base.push(this.#digit(base, 10));
      base.push(this.#digit(base, 11));

      return base.join('') === c.join('');  // Compara o CPF calculado com o CPF original
   }
}

const cpf = new CPF("539.045.818-48");
console.log(`CPF atribuído: ${cpf.get()}\nVálido: ${cpf.ok() ? 'Sim' : 'Não'}`);
cpf.set("539.045.818-49");
console.log(`CPF alterado: ${cpf.get()}\nVálido: ${cpf.ok() ? 'Sim' : 'Não'}`);
cpf.set("539.045.818-4");
console.log(`CPF inválido: ${cpf.get()}\nVálido: ${cpf.ok() ? 'Sim' : 'Não'}`);