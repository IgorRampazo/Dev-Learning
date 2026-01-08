function Pessoa(nome, idade)
{
   return {nome: nome, idade: idade};
}

const {nome, idade} = Pessoa("Igor", 19);

console.log(`Meu nome é ${nome} e tenho ${idade} anos.`);

function falarFrase(comeco)
{
   function falarResto(resto)
   {
      return `${comeco} ${resto}`;
   }

   return falarResto;
}

const fala = falarFrase("Olá");
console.log(fala("mundo!"));

function Multiplicador(valor, multiplicador)
{
   return valor * multiplicador;
}

console.log(Multiplicador(2, 2));