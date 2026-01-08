def saudacao(msg, name):
   return f'{msg}, {name}'

def executa(funcao, msg, name):
   return funcao(msg, name)

message = executa(saudacao, 'Bom dia', 'Igor')
print(message)