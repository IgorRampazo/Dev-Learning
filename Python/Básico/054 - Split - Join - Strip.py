# Texto a ser percorrido
resumo_onePiece = ' A série foca em Monkey D. Luffy, um jovem que se tornou usuário de Akuma no Mi acidentalmente quando era criança. Ele comeu a Akuma no Mi conhecida como Gomu Gomu no Mi, ou Fruta da Borracha, que estava sob posse da tripulação do poderoso pirata Shanks, o Ruivo, o ídolo de infância de Luffy.'

cpf = ['539', '045', '818']
cpf_format1 = '.'.join(cpf)
cpf_format2 = [cpf_format1, '48']
cpf_formatado = '-'.join(cpf_format2)

print(cpf_formatado)

paragrafo = "Olha só , que coisa interessante"
lista_frase = map(str.strip, paragrafo.split(','))

for i in lista_frase:
   print(i)

# Ira separar cada palavra pelos espaços em branco
lista_palavras = resumo_onePiece.split()
palavra_pBuscar = input()

for i in lista_palavras:
   if i.lower() == palavra_pBuscar.lower():
      print(f'A palavra {palavra_pBuscar} foi encontrada!')
      
if palavra_pBuscar in lista_palavras:
   print(f'A palavra {palavra_pBuscar} está presente no resumo.')