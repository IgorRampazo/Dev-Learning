class CPF
{
   #cpf;

   constructor(cpf)
   {
      this.set(cpf);
   }

   get = () => this.#cpf;
   set = (cpf) => this.#cpf = cpf;

   #digit(arr, n)
   {
      const soma = arr.reduce((acc, v, i) => acc + v * (n - i), 0);
      const r = soma % 11;
      return r < 2 ? 0 : 11 - r;
   }

   ok()
   {
      const c = this.#cpf.replace(/\D+/g, '').split('').map(Number);

      if (c.length !== 11)
         return false;

      const base = c.slice(0, 9);
      base.push(this.#digit(base, 10));
      base.push(this.#digit(base, 11));

      return base.join('') === c.join('');
   }
}

export default CPF;