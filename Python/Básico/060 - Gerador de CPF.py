import random as rd

cpf = ''

for i in range(9):
   cpf += str(rd.randint(0, 9))

# Calculando 1° digito

def getDigit(interval, start):
   soma = 0
   
   for i in range(interval):
      soma += int(cpf[i]) * (start - i)
   
   result = ((soma * 10) % 11)
   soma = 0
   digito = 0 if result > 9 else result
   return str(digito)

cpf += getDigit(9, 10)
cpf += getDigit(10, 11)

cpf = '{}.{}.{}-{}'.format(cpf[0:3], cpf[3:6], cpf[6:9], cpf[9:11])
print(cpf)