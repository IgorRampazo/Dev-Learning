def multiplicador(multiplicador):
   def multiplicar(numero):
      return numero * multiplicador
   return multiplicar

duplicar = multiplicador(2)

print(duplicar(2))