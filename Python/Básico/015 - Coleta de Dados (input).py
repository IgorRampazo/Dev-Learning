import datetime

def printDataPerson(name, weigth, height, birthYear):
   print("----------------------------------")
   age = (datetime.date.today().year) - birthYear
   # printando dados
   datas = "Nome: {nome} \nIdade: {idade} \nPeso: {peso:.2f} \nAltura: {altura:.2f}"
   formatedDatas = datas.format(nome = name, idade = age, peso = weigth, altura = height)
   print(formatedDatas)
   

# nome
name = str(input("Informe seu nome: "))
# Peso, Altura
weigth, height = map(float, input("Informe seu peso e altura (nesta ordem!): ").split())
# Idade
birthYear = int(input("Informe seu ano de nascimento: "))

printDataPerson(name, weigth, height, birthYear)

n1, n2 = input().split()

if (n1 > 0 and n2 > 0):
   int_n1, int_n2 = map(int, [n1, n2])