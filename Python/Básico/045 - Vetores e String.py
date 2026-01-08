""" 
   * Vetores: - Lista de valores que suporta qualquer tipo (Mutável)
   * Métodos: - append, insert, pop, del, clear, extend, +
"""

#  (+)  0 1 2 3
#  (-)  4 3 2 1
#       i g o r

""" 
   string = 'igor'

   print(string[0])
   print(string[-4])
   string = list(string)
   print(string) 
"""
#    (+) 0  1    2     3       4
#    (-) 5  4    3     2       1
lista = [1, 1.5, True, 'Igor', [1, 2]]

for i in lista:
   print(f'{type(i)} - {i}')