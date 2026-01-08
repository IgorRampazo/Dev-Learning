export default class CPF
{
   #cpf;

   constructor(cpf)
   {
      this.cpf = cpf;
   }

   get cpf() { return this.#cpf; }

   set cpf(value)
   {
      const clean = value.replace(/\D+/g, '');
      this.#cpf = clean.length === 11 ? clean : '00000000000';
   }

   static digit(arr, weight)
   {
      const sum = arr.reduce((acc, v, i) => acc + v * (weight - i), 0); // Soma os produtos dos dígitos pelos pesos
      const rest = sum % 11;                                            // Calcula o resto da divisão por 11
      return rest < 2 ? 0 : 11 - rest;                                  // Retorna o digito desejado
   }

   ok()
   {
      const nums = this.#cpf.split('').map(Number);                     // Remove caracteres não numéricos e converte para números

      if (nums.length !== 11)
         return false;

      const base = nums.slice(0, 9);
      base.push(CPF.digit(base, 10));
      base.push(CPF.digit(base, 11));

      return base.join('') === nums.join('');                           // Compara o CPF calculado com o CPF original
   }
}
