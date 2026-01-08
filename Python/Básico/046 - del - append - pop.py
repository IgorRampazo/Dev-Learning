""" 
   * Métodos: - append, insert, pop, del, clear, extend, +
   * CREATE READ UPDATE DELETE (CRUD)
   * Criar  Ler  Editar Excluir
"""

lista = [1, 4, 3, 2]
print(lista, '\n')

# lista[1] = 2
# lista[3] = 4
# print(lista)

lista.sort() # Ordena os valores dentro da lista
print(lista)

lista.append(5) # Inseri um valor no final da lista
print(lista)

lista.pop() # Remove o último valor da lista
print(lista)

del lista[3] # Remove um indice e seu valor especifico
print(lista)

lista.insert(3, 4)
print(lista)

lista.clear() # Limpa sua lista, ou seja remove todos os valores
print(lista)