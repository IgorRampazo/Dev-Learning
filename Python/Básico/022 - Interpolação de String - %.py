from termcolor import colored

nome = 'Igor Rampazo'
idade = 18
altura = 1.73

frase0 = nome + ' tem ' + str(idade) + ' anos e possui ' + str(altura) + ' m de altura'
frase1 = f'{nome} tem {idade} anos e possui {altura} m de altura'
frase2 = '{} tem {} anos e possui {} m de altura'.format(nome, idade, altura)
frase3 = '%s tem %i anos e possui %.2f m de altura' % (nome, idade, altura)

print(colored(frase0, 'red'))
print(colored(frase1, 'green'))
print(colored(frase2, 'blue'))
print(colored(frase3, 'yellow'))
print(colored('(0)', 'cyan'), colored('Inicio', 'yellow'))