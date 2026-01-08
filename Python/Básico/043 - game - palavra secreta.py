from termcolor import colored as cor

def clear_lines(n):
   for _ in range(n):
      print("\033[F", end="")
      print("\033[K", end="")

print(cor('[SECRET WORD GAME]\n', 'green'))

word = input(cor('Informe a Palavra Secreta: ', 'light_magenta'))

print(cor('--------------------------', 'green'))

word_game = []

for i in enumerate(word):
   word_game.append('_')
   
tentativas = 0
pos = 0

while pos != len(word):
   print('\n', word_game, '\n')

   letter = input(cor(f'Informe a letra da Palavra secreta na Posição [{pos + 1}]: '))
   
   if letter.lower() == word[pos].lower():
      word_game[pos] = letter
      pos += 1
      clear_lines(4)
   else:
      clear_lines(4)
      print(cor(f'\nTentativa(s) Incorreta(s): {tentativas + 1}x\n', 'light_red'))
      tentativas += 1
else:
   print('\n', word_game, '\n')
   print(cor('Parabéns, você concluio o jogo!', 'green'))
   print(cor(f'Palavra secreta: {word}', 'green'))
   print(cor(f'Número de Erros: {tentativas + 1}\n', 'magenta'))