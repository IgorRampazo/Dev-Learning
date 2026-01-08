from termcolor import colored
import datetime

def data_validate(f_name, l_name, b_date, weight,  height):
   # Validando Nome Completo
   str_f_name = str(f_name) if len(str(f_name)) >= 3 else str('First Name Invalid')
   str_l_name = str(l_name) if len(str(l_name)) >= 3 else str('Last Name Invalid')
   # Validando idade
   int_b_date = int(b_date) if int(b_date) >= 1900 else str('Date Invalid')
   int_age = ((datetime.date.today().year - 1) - int_b_date) if int_b_date != 'Date Invalid' else 'Age Invalid'
   # Validando Peso e Altura
   float_weight = float(weight) if float(weight) >= 1 else str('Weight Invalid')
   float_height = float(height) if float(height) >= 1 else str('Height Invalid')
   
   return [f'{str_f_name} {str_l_name}', int_age, float_weight, float_height]

def show_data(general_data):
   if general_data[0] != 'First Name Invalid' and general_data[1] != 'Age Invalid':
      print(colored('Nome Completo: ', 'yellow'), colored(general_data[0], 'blue'))
      print(colored('Nome completo Invertido: ', 'yellow'), colored(general_data[0][::-1], 'blue'))
      print(colored('Numero de letras do seu Nome Completo', 'yellow'), colored(len(general_data[0]), 'blue'))
      print(colored('Primeira Letra do seu 1° Nome: ', 'yellow'), colored(general_data[0][0], 'blue'))
      print(colored('Ultima Letra do seu Sobrenome: ', 'yellow'), colored(general_data[0][-1], 'blue'))
      print(colored('Idade: ', 'yellow'), colored(f'{general_data[1]}', 'blue'))
      print(colored('Peso: ', 'yellow'), colored(f'{general_data[2]:.2f}', 'blue'))
      print(colored('Altura: ', 'yellow'), colored(f'{general_data[3]:.2f}', 'blue'))
   else:
      print(colored('Dados Invalidos', 'red'))

first_name = input(colored('Informe seu Primeiro nome: ', 'cyan'))
last_name = input(colored('Informe seu Sobrenome: ', 'cyan'))
birth_date = input(colored('Informe seu Ano de nascimento: ', 'cyan'))
weight = input(colored('Informe seu Peso: ', 'cyan'))
height = input(colored('Informe sua Altura: ', 'cyan'))

validated_data = data_validate(first_name, last_name, birth_date, weight, height)
print(colored('--------------------------------------------', 'grey'))
show_data(validated_data)