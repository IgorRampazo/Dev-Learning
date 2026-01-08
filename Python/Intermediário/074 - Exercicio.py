letters = set()

while True:
    letter = input('Informe uma Letra: ')

    if all(char not in letter for char in letters):
        letters.update(letter)
    
    print(letters)
