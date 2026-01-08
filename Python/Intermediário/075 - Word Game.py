from termcolor import colored as cor
import os, time

secret_word = input(cor('\nInforme a Palavra Secreta: ', 'yellow'))

attempts = 0
pos = 0
word = []

for i in enumerate(secret_word):
   word.append('_')

while pos != len(secret_word):
   os.system('cls')
   print(cor('\n# -------- Secret Word Game -------- #\n', 'magenta'))
   print(f'\n{word}\n')

   letter = input(cor('Informe uma Letra: ', 'light_grey'))
   
   if len(letter) == 1:
      if letter in secret_word:
         print(cor('Letra Correta!...', 'green'))
         time.sleep(2)
         
         for i, value in enumerate(secret_word):
            if letter.lower() == value.lower():
               word[i] = value
               pos += 1
         
         attempts += 1
else:
   print(f'\n{word}\n')
   print(cor('\n# -------- Fim de Jogo -------- #\n', 'magenta'))
   print(f'\nParabéns, você acertou a palavra secreta: {secret_word}\n')
   print(cor(f'Número de Tentativas: {attempts}\n', 'magenta'))