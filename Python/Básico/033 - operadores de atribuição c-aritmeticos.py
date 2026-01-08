""" 

   * Operadores de atribuição
   
    # (=) - num1 = num2
    # (+=) - num1 = num1 + num2
    # (-=) - num1 = num1 - num2
    # (*=) - num1 = num1 * num2
    # (/=) - num1 = num1 / num2
    # (//=) - num1 = num1 // num2
    # (**=) - num1 = num1 ** num2
    # (%=) - num1 = num1 % num2

"""

n1, n2 = map(int, [3,2])
org = n1
n1 += n2
print(f'{n1}')
n1 = org
n1 -= n2
print(f'{n1}')
n1 = org
n1 *= n2
print(f'{n1}')
n1 = org
n1 /= n2
print(f'{n1}')
n1 = org
n1 //= n2
print(f'{n1}')
n1 = org
n1 **= n2
print(f'{n1}')
n1 = org
n1 %= n2
print(f'{n1}')
n1 = org