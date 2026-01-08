// * IIEF - Immediately Invoked Function Expression (Função auto-invocada)

(function()
{
   let funcao = 'IIEF dentro!';
   console.log(funcao);
})();

let funcao = 'IIEF fora!';
console.log(funcao);