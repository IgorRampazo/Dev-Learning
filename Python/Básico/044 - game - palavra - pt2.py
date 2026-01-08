palavra_secreta = 'teste'
letras_acertadas = ''
tentativas = 0
replay = True

while replay:
   letra = str(input())
   
   if len(letra) != 1:
      print('*Informe apenas uma letra*')
      continue
   
   if letra in palavra_secreta:
      letras_acertadas += letra
   
   palavra_formada = ''   
   
   for letra_secreta in palavra_secreta:
      if letra_secreta in letras_acertadas:
         palavra_formada += letra_secreta
      else:
         palavra_formada += '*'
   
   if letra not in palavra_secreta:
      tentativas += 1
   
   print(f'Palavra formada: {palavra_formada}')
   
   if palavra_formada == palavra_secreta:
      print('VOCÊ GANHOU!! PARABÉNS!')
      print('A palavra era', palavra_secreta)
      print(f'Número de Tentativas: {tentativas}')
      replay = False