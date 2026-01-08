""" 
   * Union - União entre os dois set
      # Ex. de uso: vetor1.union(vetor2)

   * Intersection - Interseção entre os dois set
      # Ex. de uso: vetor1.intersection(vetor2)
      
   * Add - Adiciona um elemento ao set
      # Ex. de uso: vetor.add(elemento)
      
   * Remove - Remove um elemento do set
      # Ex. de uso: vetor.remove(elemento)
   
   * Discard - Remove um elemento do set
      # Ex. de uso: vetor.discard(elemento)
"""

li = [1, 2, 3, 4]
lo = [4, 5, 6, 7, 8]
li = set(li)
lo = set(lo)

lio = li.union(lo) # União entro os dois sets
loi = li.intersection(lo) # Interseção entre os dois set

print("União dos dois sets:", lio)
print("Interseção entre os dois sets:", loi)

# Adicionando um elemento ao set
lio.add(9)
print("Adicionando um elemento ao set:", lio)

# Removendo um elemento do set
lio.remove(9)
print("Removendo um elemento do set:", lio)

# Verificando se um elemento está presente no set
print(5 in li) # False
print(9 in li) # True

# setar o set inteiro
lio = lio.update(('Olá Mundo', 1, 2, 3, 4))
# Limpar set Inteiro
print(lio) # None

""" 
   # OPERADORES DE CONJUNTO
   
   * & - Interseção
   * | - União
   * - Diferença
   * ^ - Diferença Simétrica
"""

[vet1, vet2] = [set([1, 2, 3]), set([2, 3, 4])]

print(vet1 & vet2) # Interseção
print(vet1 | vet2) # União
print(vet1 - vet2) # Diferença
print(vet1 ^ vet2) # Diferença Simétrica