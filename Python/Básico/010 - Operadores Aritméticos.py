# Adição (+)
a1, a2 = map(int, input().split())
print(f"A soma de {a1} + {a2} e: {a1 + a2}")

# Substração (-)
s1, s2 = map(float, input().split())
print(f"A substração de {s1} + {s2} e: {s1 - s2}")

# Multiplicação (*)
m1, m2 = map(int, input().split())
print(f"A multiplicação de {m1} x {m2} e: {m1 * m2}")

# Divisão (/)
d1, d2 = map(float, input().split())
print(f"A divisão de {d1} / {d2} e: {d1 / d2}")

# Resto da Divisão (%)
rd1, rd2 = map(float, input().split())
print(f"O resto da divisão de {rd1} / {rd2} e: {rd1 % rd2}")

# Parte Inteira da Divisão (//)
pid1, pid2 = map(float, input().split())
print(f"Parte Inteira da divisão de {pid1} / {pid2} e: {pid1 // pid2}")

# Exponênciação
exp1, exp2 = map(int, input().split())
print(f"{exp1} elevado a {exp2} e igual a: {exp1 ** exp2}")

# Verificar Divisibilidade
num, den = map(int, input().split())
print(f"{num} e divisivel por {den} ?: {(num % den) == 0}")

# Verificar se á impar ou par
n1 = int(input())
isParOImpar = "Par" if n1 % 2 == 0 else "Impar"
print(f"{n1} e impar ou par ?: {isParOImpar}")