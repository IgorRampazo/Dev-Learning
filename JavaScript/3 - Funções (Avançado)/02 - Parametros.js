function sum()
{
   let soma = 0;

   for (let argument in arguments)
      soma += arguments[argument];
   
   return soma;
}

console.log(sum(1, 2, 3, 4, 5));

// Parametro p/ sustentar qualquer argumento
function soma(a = 0, b = 0)
{
   return a + b;
}
console.log(soma(5));

// Parametro p/ sustentar qualquer argumento 2
function exibirPessoa( {nome, idade = undefined} )
{
   console.log(`Meu nome é ${nome} e ${idade ? `tenho ${idade} anos` : `minha idade não foi informada`}`);
}

exibirPessoa({nome: 'Lucas'});