cont = 0

string = 'Igor Fernando Melo Rampazo'

while cont < len(string):
   if string[cont] != ' ':
      print(string[cont], end='')
   else:
      print()
   cont += 1
   
print('\n')

name = 'Igor Rampazo'

i = 0
new_name = ''
while i < len(name):
    word = name[i]
    new_name += f'*{word}'
    i += 1

new_name += '*'
print(new_name)