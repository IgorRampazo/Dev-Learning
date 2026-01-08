ptFlutante = 1.157
print(f'{round(ptFlutante, 2)}')

# Precisão
import decimal as dec

n1, n2 = [0.1, 0.7]
n1, n2 = map(dec.Decimal, [n1, n2])

print(f'Soma de Precisão: {n1 + n2}')
print(f'{round((n1 + n2), 2)}')
print(f'{(n1 + n2):.2f}')