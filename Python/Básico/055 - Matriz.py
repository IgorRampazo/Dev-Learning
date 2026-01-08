salas = [
   ['Adrian', 'Beatriz', 'Caio', 'Daiana'],
   ['Erick', 'Fernanda', 'Gael', 'Helena'],
   ['Igor', 'Joaquim', 'Kevin', 'Lorenzo'],
   ['Marcus', 'Nicole', 'Otavio', 'Paula'],
   ['Quentin', 'Raissa', 'Saulo', 'Thaís'],
   ['Uriel', 'Vanessa', 'William', 'Xuxa'],
   ['Yan', 'Zatana']
]

for id_sala, alunos in enumerate(salas):
   print(f'{id_sala}')
   for aluno in alunos:
      print(f'\t{aluno}')