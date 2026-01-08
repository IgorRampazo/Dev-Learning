let cpf = "53904581848";

function get_digito(cpf, n)
{
   let soma, digito, resto;

   soma = cpf.reduce((acc, item, index) => (acc += item * (n - index)), 0);
   resto = soma % 11;
   digito = resto < 2 ? 0 : 11 - resto;

   return digito;
}

function validarCPF(cpf)
{
   let cpf_original = cpf;

   // Recebe um CPF no formato de string e converte para um array de números
   cpf = cpf.split('').map(i => parseInt(i));
   cpf = cpf.slice(0, 9);
   // Cálculo do primeiro dígito verificador
   cpf.push(get_digito(cpf, 10));
   // Soma dos dígitos multiplicados por seus pesos para o segundo dígito
   cpf.push(get_digito(cpf, 11));

   return cpf.join('') === cpf_original;
}

if (validarCPF(cpf))
   console.log(`O CPF ${cpf} é válido.`);