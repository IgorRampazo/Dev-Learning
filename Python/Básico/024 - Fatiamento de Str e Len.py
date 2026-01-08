#         0123456789
string = "Lorem ipsum dolor sit amet, consectetur adip"

# [::] => indica que ira contar até o fim / Inicio, precisa de Inicio ou fim
# [:] => Indica o intervalo que ira contar, precisa de  inicio & Fim
# Fatiamento [i:f:p] [::]
# Inicio i
# Fim f
# Intervado p
print(string[0:5])
print(string[:5])

print(string[0:9])
print(string[0:9:3])
""" print(string[-2:-8]) """