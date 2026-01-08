""" 
   * Espaços dentro da Memoria para armazenar algum valor
   * (=) => É o operador de Atribuição
   * PEP8 - Guia de Estilo para o Código python
"""

import datetime

nome, sobrenome = input("Informe seu Nome e Sobrenome: ").split()
ano_nascimento = int(input("Informe seu Ano de Nascimento: "))
ano_atual = datetime.date.today().year
idade = ano_atual - ano_nascimento
maior_de_idade = "sim" if idade >= 18 else "Não"
altura_metros = float(input("Informe sua Altura em Metros: "))

print("Nome", nome)
print("Sobrenome", sobrenome)
print("Idade", idade - 1)
print("Ano de Nascimento", ano_nascimento)
print("É maior de Idade", maior_de_idade)
print("Altura em Metros", altura_metros)


""" import datetime

data = datetime.date.today()

ano = data.year
mes = data.month
dia = data.day

print(f"Data Atual: {dia}/{mes}/{ano}") """