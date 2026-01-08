function Calculadora() 
{
   let lista_historico = [];

   // * Propriedades
   this.display = document.querySelector('.display');
   this.historico = document.querySelector('.ht-list');
   this.botaoMobileHistorico = document.querySelector('.b-ht');
   this.botaoDelHistorico = document.querySelector('.bi-trash3');

   // * Métodos

   // Inicializa os Eventos dos Botões
   this.iniciar = () => 
   {
      this.acionarClick();
      this.acionarTeclado();
      this.exibirLixeira();
      this.acionarLixeira();
   };

   // Limpar Visor
   this.limpar = () => this.display.value = '';
   // Remover Último Caractere
   this.removerCaracter = () => this.display.value = this.display.value.slice(0, -1);
   // Inserir valor no Visor
   this.inserir = valor => this.display.value += valor;
   // Fabricar Objeto "Item do Histórico"
   this.fabricarItemHistorico = (contaDisplay, resultado) => { return {conta: contaDisplay, resultado: resultado} };

   this.exibirLixeira = () =>
   {
      this.botaoMobileHistorico.addEventListener('click', () => 
      {
         document.querySelector('.historico').classList.toggle('active');
      });
   };

   // Acionar Evento de Limpar Histórico
   this.acionarLixeira = () =>
   {
      this.botaoDelHistorico.addEventListener('click', () => 
      {
         lista_historico = [];
         this.atulizarHistorico();
      });
   };

   // Acionar Eventos dos Itens do histórico
   this.acionaItemHistorico = () => 
   {
      const itens = this.historico.querySelectorAll('li');

      itens.forEach(item => 
      {
         item.addEventListener('click', () => 
         {
            let conta = item.querySelector('span').innerHTML;
            document.querySelector('.historico').classList.remove('active');
            this.display.value = conta;
         });
      });
   };

   // Inserir cálculo no histórico
   this.atulizarHistorico = () =>
   {
      this.historico.innerHTML = '';

      lista_historico.forEach(item =>
      {
         const itemLi = document.createElement('li');
         itemLi.innerHTML = `<span class="ct-ht">${item.conta}</span> <p>${item.resultado}</p>`;
         itemLi.title = 'Clicl para refazer a conta';
         this.historico.appendChild(itemLi);
      });

      this.acionaItemHistorico();
   };

   // Realiza o Cálculo da Conta
   this.calcular = () =>
   {
      let conta = this.display.value;

      try 
      {
         this.display.value = eval(conta);
         lista_historico.push(this.fabricarItemHistorico(conta, this.display.value));
         this.atulizarHistorico();
      }
      catch (error) 
      {
         alert('Ocorreu um erro ao realizar o cálculo');
         console.log(error);
      }
   };

   this.acionarTeclado = () => 
   {
      document.addEventListener('keyup', (e) => 
      {
         const key = e.keyCode;

         if (key === 13) this.calcular();
         else if (key >= 48 && key <= 57) this.inserir(e.key);
         else if (key >= 96 && key <= 105) this.inserir(e.key);
         else if (['+', '-', '*', '/'].includes(e.key)) this.inserir(e.key);
         else if (key === 8) this.removerCaracter();
         else if (key === 27) this.limpar();
      });
   };

   this.acionarClick = () => 
   {
      document.addEventListener('click', (event) => 
      {
         const element = event.target;

         if (element.classList.contains('btn-cls')) this.limpar();
         if (element.classList.contains('btn-num')) this.inserir(element.innerText);
         if (element.classList.contains('btn-del')) this.removerCaracter();
         if (element.classList.contains('btn-eq')) this.calcular();
      });
   };
}

const calculadora = new Calculadora();
calculadora.iniciar();