def searchWord(word, text):
   if len(word) >=3 and len(text) >= 3:
      if word in text:
         print(f"A palavra '{word}' foi encontrada na frase '{text}'.")
      if word not in text:
         print(f"A palavra '{word}' não foi encontrada na frase '{text}'.")

text = str(input("Informe a Frase: "))   
word = str(input("Informe a Palavra que sera buscada dentro da Frase: "))
searchWord(word, text)