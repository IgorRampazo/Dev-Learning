""" 
   (Conversão de Tipos, Coersão, Typecasting, Coercion) 

   * Estes diferentes nomes se referêm a conversã de Tipos de Dados

   * (int()) => Converte um valor para inteiro
   * (float()) => Converte um valor para ponto flutuante
   * (str()) => Converte um valor para string
   * (bool()) => Converte um valor para booleano
   * (complex()) => Converte um valor para complexo (número imaginário)
"""

value = '1'

print(f"{type(value), value} => {type(int(value)), int(value)}")
print(f"{type(value), value} => {type(float(value)), float(value)}")
print(f"{type(value), value} => {type(str(value)), str(value)}")
print(f"{type(value), value} => {type(bool(value)), bool(value)}")
print(f"{type(value), value} => {type(complex(value)), complex(value)}")

print("-------------------------------------------------------------")

print(int('1') + 1)
print(int('1') + int(1.0))