n1, n2 = map(int, [2, 3])

n3 = (int(n1) + int(n2)) if int(n1) > 0 and int(n2) > 0 else str('Um dos 2 valores estão errado(s)')

print(n3)