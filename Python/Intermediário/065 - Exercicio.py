# Questão (1)
def mult(*args):
    result = 1
    for num in args:
        result *= num
    return result
 
resultado = mult(1, 2, 3, 4)
print (resultado)

# Questão (2)
def paridade(num):
   if num % 2 == 0:
      return f'{num} é: Par'
   
   return f'{num} é: Ímpar'

print(paridade(5))