import GeraCpf from './modules/GeraCpf';
import './assets/css/style.css';

(function()
{
   const result = document.querySelector('.result');
   const cpf = new GeraCpf().geraCPF();
   result.innerHTML = '' + cpf;
   result.innerHTML += '\nO cpf acima é válido? ' + (new GeraCpf().isOk(cpf) ? 'Sim' : 'Não');
})();