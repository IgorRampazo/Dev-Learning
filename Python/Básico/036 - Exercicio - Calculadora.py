from termcolor import colored as color

replay = 1

while replay != 0:
   num1 = input(color('Informe o 1° valor p/ o Calculo: ', 'cyan'))
   num2 = input(color('Informe o 2° valor p/ o Calculo: ', 'cyan'))
   
   print(color('\nOpções de Cálculo:', 'green'))
   print(color('(1)', 'light_magenta'), color('Adição (+)', 'grey'))
   print(color('(2)', 'light_magenta'), color('Subtração (-)', 'grey'))
   print(color('(3)', 'light_magenta'), color('Multiplicação (*)', 'grey'))
   print(color('(4)', 'light_magenta'), color('Divisão (/)', 'grey'))
   
   opcao = int(input(color('\nInforme a opção desejada: ', 'cyan')))
   
   match(opcao):
      case 1:
         result = float(num1) + float(num2)
         print(color(f'\nResultado da Adição: {result:.1f}', 'green'))
      case 2:
         result = float(num1) - float(num2)
         print(color(f'\nResultado da Subtração: {result:.1f}', 'green'))
      case 3:
         result = float(num1) * float(num2)
         print(color(f'\nResultado da Multiplicação: {result:.1f}', 'green'))
      case 4:
         if num2 != 0:
            result = float(num1) / float(num2)
            print(color(f'\nResultado da Divisão: {result:.1f}', 'green'))
         else:
            print(color('\nErro: Divisão por zero não é permitida.', 'red'))
      case _:
         print(color('\nOpção inválida.', 'red'))
      
   replay = color(input('\nDeseja realizar outro cálculo? (1 - Sim, 0 - Não): '), 'cyan')