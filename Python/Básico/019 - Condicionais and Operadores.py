def hierarchy(value1, value2):
   if value1 == value2:
      return "Os dois Valores são iguais"
   if value1 > value2:
      return f"o Valor 1 {value1} é maior que o valor 2 {value2}"
   if value1 < value2:
      return f"o Valor 1 {value1} é menor que o valor 2 {value2}"
   

v1, v2 = map(int, input().split())
result = hierarchy(v1, v2)
print(result)