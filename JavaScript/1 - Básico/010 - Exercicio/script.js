let end = true;

function inputTwo() 
{
   const num1 = parseInt(prompt('Informe o primeiro número:'));
   const num2 = parseInt(prompt('Informe o segundo número:'));
   return [num1, num2];
}

console.log('[1] - Soma\n[2] - Subtração\n[3] - Multiplicação\n[4] - Divisão\n[0] - Sair');
   
const option = parseInt(prompt('Informe a opção desejada:'));
   
switch (option) 
{
   case 1:
      alert('\n# - - - - Soma - - - - #\n');
      const [num1, num2] = inputTwo();
      console.log(`Resultado: ${num1 + num2}`);
      break;

   case 2:
      alert('\n# - - - - Subtração - - - - #\n');
      const [num3, num4] = inputTwo();
      console.log(`Resultado: ${num3 - num4}`);
      break;
      
   case 3:
      alert('\n# - - - - Multiplicação - - - - #\n');
      const [num5, num6] = inputTwo();
      console.log(`Resultado: ${num5 * num6}`);
      break;
      
   case 4:
      alert('\n# - - - - Divisão - - - - #\n');
      const [num7, num8] = inputTwo();
      const msg = (num8 === 0) ? console.log('Erro: Divisão por zero não é permitida!') : console.log(`Resultado: ${num7 / num8}`);
      break;

   default:
      console.log('Opção inválida!');
      break;
}