""" 
   * Flags: Bandeira, Marcar Local
   * None: Não valor
   * is, is not: é ou não é (tipo, valor, identidade)
"""

student = "Igor"
passou_pelo_if = False

if (len(student) >= 3 and isinstance(student, str)):
   passou_pelo_if = True
   print("Nome Válido!")
   
print(f"Passou pelo if?: {passou_pelo_if}")

if passou_pelo_if is True:
   print("Nome Válido!")