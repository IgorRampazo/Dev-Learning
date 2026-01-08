function calcular(a, b, callback) 
{
   callback(a, b);
}

function soma(a, b) 
{
   setTimeout(() => 
   {
      console.log(`A soma de ${a} + ${b} é: ${a + b}`);
   }, 3000);
}

function multiplicar(a, b) 
{
   setTimeout(() => 
   {
      console.log(`A multiplicação de ${a} * ${b} é: ${a * b}`);
   }, 1000);
}

calcular(1, 2, soma);
calcular(1, 2, multiplicar);