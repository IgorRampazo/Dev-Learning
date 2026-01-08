import re
import random

# cpf = input('Informe seu CPF: ')
cpf = '539.045.818-48'
cpf = re.sub(r'[^0-9]', '', cpf)

soma_1D, soma_2D = [0, 0]
start_1D, start_2D = [10, 11]

for i in range(9):
   interval = start_1D - i
   soma_1D += int(cpf[i]) * interval

for i in range(10):
   interval = start_2D - i
   soma_2D += int(cpf[i]) * interval

#         7  4  6  .  8  2  4  .  8  9  0  -  7 0

# 1° DC   10 9  8  .  7  6  5  .  4  3  2
# 1° DS   70 36 48    56 12 20    32 27 0 = 301

# 2° DC   11 10 9     8  7  6     5  4  3     2
# 2° DS   77 40 54    64 14 24    40 36 0     14

result_1D = ((soma_1D * 10) % 11)
# (301 * 10) % 11 = 7
result_2D = ((soma_2D * 10) % 11)
# (363 * 10) % 11 = 0

# se result for maior que 9, 1° digito é 0. senão, 1° digito é result
digito_1 = 0 if (result_1D > 9) else result_1D
# se result for maior que 9, 2° digito é 0. senão, 2° digito é result
digito_2 = 0 if (result_2D > 9) else result_2D

print(digito_1)
print(digito_2)