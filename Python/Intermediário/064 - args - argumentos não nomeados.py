x, y, *z = 1, 2, 3, 4
print(x, y, z)

def soma(*args):
   print(args, type(args))
   return list(args)
lista = soma(1, 2, 3, 4)
print(sum(tuple(lista)))