dicts = [
    {'nome': 'Luiz', 'sobrenome': 'Miranda'},
    {'nome': 'Maria', 'sobrenome': 'Oliveira'},
    {'nome': 'Daniel', 'sobrenome': 'Silva'},
    {'nome': 'Eduardo', 'sobrenome': 'Moreira'},
    {'nome': 'Aline', 'sobrenome': 'Souza'},
]

def exibir_dict(lista):
   for dic in lista:
      print(dic)
   print()

l1 = sorted(dicts, key = lambda dic: dic['nome'])
l2 = sorted(dicts, key = lambda dic: dic['sobrenome'])

exibir_dict(l1)
exibir_dict(l2)

somar = lambda *args: sum(args)

print(somar(1, 2, 3, 4, 5, 6, 7, 8, 9, 10))