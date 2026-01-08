from termcolor import colored
from datetime import datetime

# Funcção para exibição de menu
def show_menu():
   print(colored('--------------------------------------', 'green'))
   print(colored('(1) ', 'red'), colored("Verificar Paridade de um número.", 'cyan'))
   print(colored('(2) ', 'red'), colored("Hora da Saudação.", 'cyan'))
   print(colored('(3) ', 'red'), colored("Verificar Comprimento de um nome.", 'cyan'))
   print(colored('(0) ', 'red'), colored("Finalizar programa.", 'cyan'))
   print(colored('--------------------------------------', 'green'))
   
   return int(input(colored('\nInforme a opção desejada: ', 'light_magenta')))

option = 1 # Opção desejada

while option != 0:
   option = show_menu()
   
   match option:
      case 1:
         print(colored('\nOpção 1 selecionada', 'green'))
         num = int(input(colored('Informe um número: ', 'light_magenta')))
         paridade = 'Par' if num % 2 == 0 else 'Impar'
         print(colored(f'O numero {num} é: ', 'green'), colored(f'{paridade} \n', 'white'))
      
      case 2:
         print(colored('\nOpção 2 selecionada', 'green'))
         # tempo Atual
         hora = input(colored('Informe as hóras (hh:mm): ', 'light_magenta'))
         hora = datetime.strptime(hora, '%H:%M').time()
         
         manha = datetime.strptime('00:00', '%H:%M').time() # Interválo da Manhã
         tarde = datetime.strptime('12:00', '%H:%M').time() # Interválo da Tarde
         noite = datetime.strptime('18:00', '%H:%M').time() # Interválo da Noite
         
         try:
            if manha <= hora < tarde:
               print("Bom dia\n")
            elif tarde <= hora < noite:
               print("Boa tarde\n")
            elif noite <= hora:
               print("Boa noite\n")
         
         except ValueError:
            print("Formato de hora inválido (hh:mm)\n")
      
      case 3:
         print(colored('\nOpção 3 selecionada', 'green'))
         name = input(colored('Informe um nome: ', 'light_magenta'))
         if len(name) <= 4:
            print(colored(f'Nome {name} é curto.\n', 'green'))
         elif len(name) > 4 and len(name) < 6:
            print(colored(f'Nome {name} possui um comprimento médio.\n', 'green'))
         elif len(name) > 6:
            print(colored(f'Nome {name} é longo.\n', 'green'))