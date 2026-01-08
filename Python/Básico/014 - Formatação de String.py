name = "Igor"
height = 1.73
weigth = 55.5
idade = 18

# (f-string)
print(name, "tem", idade, "anos, sua altura e", height, "e seu peso e", weigth)
print(f"{name} tem {idade} anos, sua altura e {height} e seu peso e {weigth:.2f}")

frase = "{name} tem {age} anos, sua altura e {height} e sue peso e {weigth:.2f}".format(name=name, age=idade, height=height, weigth=weigth)
print(f"{frase}")

frase2 = "{name} tem {age} anos, sua altura e {height} e sue peso e {weigth:.2f}"
fraseFormatada = frase2.format(name=name, age=idade, height=height, weigth=weigth)
print(fraseFormatada)