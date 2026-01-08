def calcImc(weight, height):
   imc = weight / (height ** 2)
   return imc

nome = str(input())
peso, altura = map(float, input().split())
result = calcImc(peso, altura)
print(f"{nome} seu IMC e: {result:.2f}")