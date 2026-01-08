const form = document.querySelector('form');

function setResult(result, type)
{
   let resultado = document.querySelector('#resultado');
   resultado.classList.remove(...resultado.classList);
   resultado.classList.add(type);
   resultado.textContent = result;
}

form.addEventListener('submit', function(event)
{
   event.preventDefault();

   let peso = parseFloat(document.querySelector('#peso').value);
   let altura = parseFloat(document.querySelector('#altura').value);

   if (peso <= 0 || altura <= 0 || peso.lenght <= 0 || isNaN(peso) || isNaN(altura))
      alert('Campos com valores inválidos');

   else
   {
      let imc = peso / (altura ** 2) || 'Dados inválidos!';

      if (imc < 18.5)
         setResult(`Seu IMC é "${imc}", Abaixo do peso`, 'good');
      else if (imc >= 18.5 && imc < 24.9)
         setResult(`Seu IMC é "${imc}", Peso normal`, 'good');
      else if (imc >= 25 && imc < 29.9)
         setResult(`Seu IMC é "${imc}", Sobrepeso`, 'alert');
      else if (imc >= 30 && imc < 34.9)
         setResult(`Seu IMC é "${imc}", Obesidade grau 1`, 'bad');
      else if (imc >= 35 && imc < 39.9)
         setResult(`Seu IMC é "${imc}", Obesidade grau 2`, 'bad');
      else
         setResult(`Seu IMC é "${imc}", Obesidade grau 3`, 'bad');
   }
});