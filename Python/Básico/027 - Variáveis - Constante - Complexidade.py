""" 
   * Variáveis - Espaços no armazenamentos para captar e armazenar algum valor
   * Constantes - Variáveis não mutaveis, ou seja seu conteudo não sofre de Alteração
"""

velocidade = 61 # Velocidade atual do carro
local_carro = 101 # Posição do carro

RADAR_1 = 60
LOCAL_1 = 100 # Posição do radar
RADAR_RANGE = 1 # Distancia onde o radar pega

def isInRange(value, pos, dif):
   return (value >= pos - dif and value <= pos + dif)

within_range = isInRange(local_carro, LOCAL_1, RADAR_RANGE)

if within_range and velocidade > RADAR_1:
   print('Carro Multado')
else:
   print('Foi de Boas')