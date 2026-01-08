from termcolor import colored as cor

lista = []

traco_sb = 'ˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍˍ'
traco_sp = 'ˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉˉ'

def alert(type):
   
   if type == 'nf': print(cor(f'\n {traco_sb} \n|           Não Encontrado           |\n {traco_sp} ', 'yellow'))
   if type == 'rs': print(cor(f'\n {traco_sb} \n|        Removido c/ Sucesso         |\n {traco_sp} ', 'green'))
   if type == 'cr': print(cor(f'\n {traco_sb} \n|        Adicionado c/ Sucesso       |\n {traco_sp} ', 'green'))
   if type == 'lc': print(cor(f'\n {traco_sb} \n|             Lista Vázia            |\n {traco_sp} ', 'red'))

while True:
   print(cor(f'|{traco_sp}|', 'cyan'))
   print(cor('|          LISTA DE COMPRAS          |', 'cyan'))
   print(cor(f'|{traco_sb}|', 'cyan'))
   print(cor('|                                    |', 'cyan'))
   
   if len(lista) > 0:
      for i, value in enumerate(lista):
         
         iPrint = f' ({i}) - {value}'
         tam_item = len(iPrint)
         rest_space = 36 - tam_item
         
         print(cor(f'|{iPrint}', 'cyan'), end='')
         
         for i in range(rest_space):
            print(' ', end='')
          
         print(cor('|', 'cyan'))
      
   else:
      print(cor('|               Vazio                |', 'cyan'))
   
   print(cor(f'|{traco_sb}|', 'cyan'))
   print(cor('| [1] Criar | [2] Remover | [0] Sair |', 'cyan'))
   print(cor(f'{traco_sp}ˉˉ', 'cyan'))
   
   choice = int(input('\nEscolha uma opção: '))
   
   if choice == 1:
      item = input('Digite o item a adicionar: ')
      lista.append(item)
      alert('cr')
      
   elif choice == 2:
      if len(lista) == 0:
         alert('lc')
      else:
         item = input('Digite o item a remover: ')
         if item in lista:
            lista.remove(item)
            alert('rs')
         else:
            alert('nf')
   
   elif choice == 0:
      break
   else:
      print(cor('Opção inválida! Tente novamente.', 'red'))
      
""" import os

lista = []

while True:
   print('Selecione uma opção')
   opcao = input('[i]nserir [a]pagar [l]istar: ')

   if opcao == 'i':
      os.system('clear')
      valor = input('Valor: ')
      lista.append(valor)
   elif opcao == 'a':
      indice_str = input(
         'Escolha o índice para apagar: '
      )

      try:
         indice = int(indice_str)
         del lista[indice]
      except ValueError:
         print('Por favor digite número int.')
      except IndexError:
         print('Índice não existe na lista')
      except Exception:
         print('Erro desconhecido')
   elif opcao == 'l':
      os.system('clear')

      if len(lista) == 0:
         print('Nada para listar')

      for i, valor in enumerate(lista):
         print(i, valor)
   else:
      print('Por favor, escolha i, a ou l.') """