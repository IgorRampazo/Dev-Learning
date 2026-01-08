def saudacao(saudacao, name):
   def saudar():
      return f"{saudacao}, {name}!"
   return saudar

saudacao_1 = saudacao('Bom dia', 'Igor')
print(saudacao_1())