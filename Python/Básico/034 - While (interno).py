N_LIN = 5
N_COL = 7

cont = 0

for i in range(N_LIN):
   for j in range(N_COL):
      cont += 1
      if cont <= 30:
         print(f'{cont:2d}', end=' ')
   print()


cont_lin = 0
cont_col = 0

lin = 5
col = 5

n = 0

while cont_lin < lin:
   cont_col = 0
   while cont_col < col:
      print(f'{n+1:2d}', end=' ')
      n += 1
      cont_col += 1
   print()
   cont_lin += 1