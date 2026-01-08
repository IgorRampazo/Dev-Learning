# - lambda: "É uma forma de criar funções anonimas e simples em uma unica linha"

add_list = lambda vetor, valor: vetor.append(valor)
def show_list(vetor):
   for i in vetor: print(i)

option = 1
vetor = []

while option:
   print("\n[1] - Inserir valor")
   print("[2] - Mostrar valores")
   
   option = int(input("\nInforme a opção desejada: "))
   
   if option == 1:
      valor = input("\nInforme o valor a ser inserido: ")
      add_list(vetor, valor)
   
   elif option == 2:
      show_list(vetor)