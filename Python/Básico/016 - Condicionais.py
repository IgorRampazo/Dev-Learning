# se(if)
# senão se(elif)
# senão(else)

def isOlderAge(age):
   if age >= 18:
      return "Sim"
   elif age <= 18:
      return "Não"
   else:
      return "Idade Inválida"

idade = int(input())
result = isOlderAge(idade)
print(f"E maior de idade ? : {result}")

import datetime

""" def getCompleteDatas(name, weight, height, birth_year):
   # Validação dos Dados
   str_name = str(name) if len(name) >= 3 else str("Name Invalid!")
   float_weight = float(weight) if (float(weight) > 0) else str('Weight Invalid!')
   float_height = float(height) if (float(height) > 0) else str('Weight Invalid!')
   int_birth_year = int(birth_year) if int(birth_year) > 0 else str('Birth Year Invalid!')
   int_current_year = datetime.date.today().year
   int_age = (int_current_year - int_birth_year) - 1
   isOlderAge = True if int_age >= 18 else False
   
   print("---------------------------------")
   print(f"Nome: {str_name}")
   print(f"Peso: {float_weight:.2f}")
   print(f"Altura: {float_height:.2f}")
   print(f"Idade: {int_age}")
   print(f"E maior de idade?: {isOlderAge}")
   print("---------------------------------")

replay = 1
   
while replay != 0:
    name = input("Informe seu nome: ")
    weight, height = input("Informe seu Peso (Kg) e Altura (m) (Nesta Ordem!): ").split()
    birth_year = input("Informe seu Ano de Nascimento: ")
    getCompleteDatas(name, weight, height, birth_year)
    replay = input("Após exibir os dados, quer informar mais usuários? Não(0)/Sim(1): ") """