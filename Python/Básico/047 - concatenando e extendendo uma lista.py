""" 
   * Métodos: - append, insert, pop, del, clear, extend, +
   * CREATE READ UPDATE DELETE (CRUD)
   * Criar  Ler  Editar Excluir
"""

# lista_a = [1, 2, 3]
# lista_b = [4, 5, 6]

# lista_c = lista_a + lista_b
# print(lista_c)


lista_1 = [1, 2, 3]
lista_2 = lista_1
print(lista_2)

lista_2[0] = 10
print(lista_2)

lista_x = [1, 2, 3]
lista_y = lista_x.copy()

lista_x[0] = 10
print(lista_y)