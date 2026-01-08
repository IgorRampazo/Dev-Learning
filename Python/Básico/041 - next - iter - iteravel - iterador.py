""" 
   * Iterável: Classes que retornam um valor por vez.
   * Iterador: Quem sabe entregar um valor por vez
   * Next: Me retorna o proximo valor
   * Iter: Me retorna seu iterador
"""


texto = iter('Igor') # __iter__()
print(next(texto)) # __next__()
print(texto)