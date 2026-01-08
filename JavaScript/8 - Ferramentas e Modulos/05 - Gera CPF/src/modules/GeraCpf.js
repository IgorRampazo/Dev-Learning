import CPF from './CPF.js';

export default class GeraCPF
{
   rand(min = 100000000, max = 999999999)
   {
      return String(Math.floor(Math.random() * (max - min) + min)).split('').map(Number)
   }

   geraCPF()
   {
      const base = this.rand();
      base.push(CPF.digit(base, 10));
      base.push(CPF.digit(base, 11));
      return base.join('');
   }

   isOk(cpf)
   {
      return new CPF(cpf).ok();
   }
}