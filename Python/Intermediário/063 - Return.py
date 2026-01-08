from termcolor import colored as color

def cpf_formatter(cpf):
   # Formatar valor fora de padrão
   cpf = cpf[0:11] if len(cpf) > 11 else cpf
   # formatted_cpf = '{}.{}.{}-{}'.format(cpf[0:3], cpf[3:6], cpf[6:9], cpf[9:11])
   formatted_cpf = f'{cpf[0:3]}.{cpf[3:6]}.{cpf[6:9]}-{cpf[9:11]}'
   # Retornar valor formatado dentro dos padrões
   return formatted_cpf

cpf = input('Informe o "número" do seu CPF: ')
cpf = cpf_formatter(cpf)
print(color(cpf, 'cyan'))