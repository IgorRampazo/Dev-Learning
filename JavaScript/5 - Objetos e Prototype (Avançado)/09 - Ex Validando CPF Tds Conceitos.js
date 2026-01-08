function CPF(cpf)
{
   Object.defineProperty(this, 'cpf_clear',
   {
      enumerable: true,
      // Getter para retornar o CPF sem formatação
      get: function() { return cpf.replace(/\D+/g, ''); }
   });
}

CPF.prototype.get_digito = function(cpf, n)
{
   let soma, digito, resto;
   // Soma os dígitos multiplicados por seus pesos
   soma = cpf.reduce((acc, item, index) => (acc += item * (n - index)), 0);
   resto = soma % 11;
   digito = resto < 2 ? 0 : 11 - resto;
   // Retorna o dígito verificador calculado
   return digito;
}

CPF.prototype.ok = function()
{
   if (!this.cpf_clear) // Verifica se o CPF foi informado
      return false;

   // Pega os primeiros 9 dígitos do CPF e converte para números
   let cpf = this.cpf_clear.split('').map(i => parseInt(i)).slice(0, 9);
   // Cálculo do 1° e 2° dígito verificador
   cpf.push(this.get_digito(cpf, 10)); // 1° dígito
   cpf.push(this.get_digito(cpf, 11)); // 2° dígito
   // Verifica se o CPF calculado é igual ao original
   return cpf.join('') === this.cpf_clear;
}

let c = new CPF("539.045.818-48");

console.log(`O CPF ${c.cpf_clear} é ${c.ok() ? 'válido' : 'inválido'}.`);