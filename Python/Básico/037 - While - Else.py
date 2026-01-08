i = 0
name = 'Igor Rampazo'

while i < len(name):
      print(name[i])
      i += 1
      
      if name[i] == 'r':
         break
else:
   print("rodou até o fim")
   
print('Não rodou até o fim')