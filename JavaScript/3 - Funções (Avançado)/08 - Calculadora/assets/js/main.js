function Criar_Calculadora()
{
   return {
      // elementos
      display: document.querySelector('.display'),

      // Métodos
      iniciar() // * Iniciar calculadora e seus eventos
      {this.clickBotoes();},

      calcular() // * Realizar cálculo
      {
         let conta = this.display.value;

         try
         {
            conta = eval(conta);

            if (!conta)
            {
               alert('Conta inválida');
               return;
            }

            this.display.value = String(conta);
         }
         catch (e)
         {
            alert('Erro ao realizar cálculo');
            return;
         }
      },

      removerCaracter() // * Remover caracter
      {this.display.value = this.display.value.slice(0, -1);},

      clearDisplay() // * Limpar tela de display
      {this.display.value = '';},

      clickBotoes()
      {
         document.addEventListener('click', (event) =>
         {
            const element = event.target;

            if (element.classList.contains('btn-num'))
               this.btnParaDisplay(element.innerText);

            if (element.classList.contains('btn-clear'))
               this.clearDisplay();
            
            if (element.classList.contains('btn-del'))
               this.removerCaracter();

            if (element.classList.contains('btn-eq'))
               this.calcular();
         });
      },

      btnParaDisplay(valor)
      {
         this.display.value += valor;
      }
   };
}

// TODO: Iniciar Calculadora
const calculadora = Criar_Calculadora();
calculadora.iniciar();