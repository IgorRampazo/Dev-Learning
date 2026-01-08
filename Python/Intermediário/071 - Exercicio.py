from termcolor import colored as color

quiz = {
   1: {'questao': 'Qual é o maior planeta do Sistema Solar?', 'alternativas': {'a': 'Marte', 'b': 'Júpiter', 'c': 'Saturno', 'd': 'Vênus'}, 'resposta': 'b'},
   2: {'questao': 'Qual é a capital da França?', 'alternativas': {'a': 'Paris', 'b': 'Londres', 'c': 'Berlim', 'd': 'Madrid'}, 'resposta': 'a'},
   3: {'questao': 'Qual é o elemento químico representado pelo símbolo "O"?', 'alternativas': {'a': 'Ouro', 'b': 'Oxigênio', 'c': 'Prata', 'd': 'Carbono'}, 'resposta': 'b'}
}

""" 4: {'questao': 'Quantos lados tem um triângulo?', 'alternativas': {'a': 'Quatro', 'b': 'Cinco', 'c': 'Três', 'd': 'Seis'}, 'resposta': 'c'},
   5: {'questao': 'Em que ano o homem pisou na Lua pela primeira vez?', 'alternativas': {'a': '1965', 'b': '1969', 'c': '1972', 'd': '1975'}, 'resposta': 'b'} """

cont_acertos = []
na = 0
nq = quiz.__len__()

for i in quiz:
   print(color(f'[{i}] - {quiz[i]['questao']}\n', 'light_magenta'))
   
   for j in quiz[i]['alternativas']:
      print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]['alternativas'][j]}', 'dark_grey'))
   print()
   
   resposta = input(color('Informe sua resposta (Ex: a, b ...): ', 'green'))
   print()
   
   #           ['sua resposta', 'resposta correta', acertou? (1-sim, 0-não)]
   if resposta == quiz[i]['resposta']:
      data_mark = [resposta, quiz[i]['resposta'], 1]
      cont_acertos.append(data_mark)
      
   else:
      data_mark = [resposta, quiz[i]['resposta'], 0]
      cont_acertos.append(data_mark)

print(color('# # # -- Resolução -- # # #', 'light_cyan'))

for i in quiz:
   if cont_acertos[i-1][2] == 1:
      print(color(f'\n[{i}] - {quiz[i]["questao"]}', 'light_magenta'), color('(Acertou)\n', 'light_green'))
      
      for j in quiz[i]['alternativas']:
         if j == cont_acertos[i-1][1]:
            print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]['alternativas'][j]}', 'green'))
         else:
            print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]["alternativas"][j]}', 'dark_grey'))
      
      na += 1
   
   else:
      print(color(f'\n[{i}] - {quiz[i]["questao"]}', 'light_magenta'), color('(Errou)\n', 'light_red'))
      
      for j in quiz[i]['alternativas']:
         if j == cont_acertos[i-1][1]:
            print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]['alternativas'][j]} (Alternativa Correta)', 'green'))
         if j == cont_acertos[i-1][0]:
            print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]['alternativas'][j]} (Alternativa Escolhida)', 'red'))
         else:
            print(color(f'({j})', 'light_blue'), color(f'- {quiz[i]["alternativas"][j]}', 'dark_grey'))
            
print(color('Acertou:', 'light_cyan'), na, color('Errou:', 'light_cyan'), (nq-na))