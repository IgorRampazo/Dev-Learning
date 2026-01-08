// * 1. Crie uma função que receba alguns Inteiros e retorne o maior entre deles.
const bigger = (values) => Math.max(...values);
console.log(bigger([1, 3, 5, 4, 2])); // 5

// * 2. Crie uma função que receba 2 argumentos respectivamente Largura e Altura. E retorne se ela estiver no modo Paisagem ou Retrato.
const mode = (width, height) => width > height ? 'Paisagem' : 'Retrato';
console.log(mode(1920, 1080)); // Paisagem

// * 3. Crie uma função que receba um número e retorne o seguinte:
   // Número é divisível por 3 = Fizz
   // Número é divisível por 5 = Buzz
   // Número é divisível por 3 e 5 = FizzBuzz
   // Número NÃO é divisível por 3 e 5 = Número
   // Checar se é número: isNaN()
   // Use números de 0 á 100

const FizzBuzz = (number) =>
{
   if (isNaN(number)) 
      return 'Não é um número';
   else
   {
      if ((number % 3) == 3 && (number % 5) == 0) return 'FizzBuzz';
      if ((number % 3) == 0) return 'Fizz';
      if ((number % 5) == 0) return 'Buzz';
      else return number;
   }
}

for (let i = 0; i <= 100; i++)
   console.log(FizzBuzz(i));