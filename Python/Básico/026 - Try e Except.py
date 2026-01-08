""" 
 * Try - Tenta Executar um Código
 * Except - Caso o código inteiro não rodar
"""

num_str = input('Informe o numero a ser Dobrado: ')

""" try:
   print(f'Str: {num_str}')
   num_float = float(num_str)
   print(f'Float: {num_float}')
   
   print(f'Numero dobrado: {num_float * 2:.1f}')
except ValueError:
   print(f'O valor fornecido "{num_str}" não é um número válido.') """

try:
   print("Teste de Linha")
   int_a = int(a)
   print("Para de rodar na Linha acima e vai para o 'Except'")
except ValueError:
   print(f'{ValueError}')