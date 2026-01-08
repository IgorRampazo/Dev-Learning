def cond(value1, value2):
   if (value1 == 1 and value2 == 1):
      print("Operador and valid")
   elif (value1 == 1 or value2 == 1):
      print("Operador or valid")
   elif not(value1 == 1 and value2 == 1):
      print("Operador not valid")
      
cond(1, 1)
cond(1, 0)
cond(0, 0)