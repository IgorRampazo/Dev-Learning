import copy

user = {
   'name': 'Igor Rampazo',
   'email': 'igorrampazo7@gmail.com',
   'password': '475'
}

tupla = (5, 5)
vetor = [5, 6]

# len - retorna quantidade de chaves do dicionario
print(f'{user.__len__()}')
# keys - retorna uma lista do nome das cheves dentro do dicionario
print(f'{user.keys()}')
# values - retorna uma lista do nome das cheves dentro do dicionario
print(f'{user.values()}')
# values - retorna uma lista de cheves e de valores do dicionario
print(f'{user.items()}')
# copy - Cópia Rasa (Faz uma cópia rasa do dicionario), pq o sinal de (=) apenas passa o mesmo local da memoria do sinal

dic1 = {
   'nome': 'Igor',
   'animais': ['gato', 'cachorro']
}

dic2 = dic1.copy()
dic3 = dic1
# deepcopy - Cópia profunda do dicionario, copia até sub niveis do dicionario
dic4 = copy.deepcopy(dic1)

dic3['nome'] = 'Igor Alterado'
dic1['nome'] = 'Igor Alterado 2'
dic4['nome'] = 'Igor Alterado final'

print(f'{dic1}\n{dic2}\n{dic3}\n{dic4}')

# get - Obtem uma chave do dicionario
print(f'{user.get('name', 'Chave não existe')}')
# pop - Remove uma chave especificada
user.pop('name', 'Chave não existe')
print(user)
# popitem - Remove a ultima chave do dicionario
user.popitem()
print(user)
# update - Atualiza um dicionario por outro, se existir chave, ira adicionar
user.update(dic1)
print(user)