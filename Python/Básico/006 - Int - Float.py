# (Int) - Número Inteiro
nInteiro1 = 1
print(type(nInteiro1))
nInteiro2 = 4
print(type(nInteiro2))

somaInt = nInteiro1 + nInteiro2
print(f"A soma é igual a: {somaInt}")

# (Float) - Número Fracionado
nPontoFlutuante1 = 1.8
print(type(nPontoFlutuante1))
nPontoFlutuante2 = 4.2
print(type(nPontoFlutuante2))

somaFloat = nPontoFlutuante1 + nPontoFlutuante2
print(f"A soma destes numeros fracionados é: {somaFloat}")

def searchType(value):
   print(type(value))
    
data = input()
searchType(data)