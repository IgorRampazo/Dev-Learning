""" 
   * Escopo de Função: Local onde o código pode atingir, não afeta o que estiver fora
"""

def soma(a, b):
   global x
   x = 5
   print(f'Soma: {a + b + x}')
   
soma(b=2, a=3)
soma(a=6, b=6)
print(x)