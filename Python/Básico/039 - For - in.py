# name = 'Igor Fernando Melo Rampazo'

# for i, letra in enumerate(name):
#    print(f'[{i}] = {letra}')

first_name = 'Igor'
name_formated = ''

for word in first_name:
   name_formated += f'*{word}'
name_formated += '*'
print(name_formated)