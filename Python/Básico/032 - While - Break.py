""" 
   * While (enquanto)
    - Executa uma ação enquanto ela for verdadeira
    - Loop Infinito - Quando exuta uma determina ação sem limite
"""

#cond = True

#while cond:
#   name, last_name = map(str, input('Informe seu nome: ').split())
#   if name == 'sair' or last_name == 'sair':
#      break
#   print(f'Nome: {name} {last_name}')

cont = 0

while cont < 10:
   print(f'Contador: {cont+1}')
   cont += 1