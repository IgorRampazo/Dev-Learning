frase = 'o rato roeu a roupa do rei de roma'

letra_atual = ''
aparicao_atual = 0
i = 0

while i < len(frase):
   if frase[i] == ' ':
      i += 1
      continue
   
   aparicao_recente = frase.count(frase[i])
   
   if aparicao_atual < aparicao_recente:
      aparicao_atual = aparicao_recente
      letra_atual = frase[i]
   
   i += 1

print(f'A letra "{letra_atual}" apareceu {aparicao_atual} vezes.')