let vetor = ['Alice', 'John', 'Dean']

/* *Métodos */

// Push - Adiciona um item ao final do array.
vetor.push('Igor');
console.log(vetor);

// Pop - Remove o último item do array.
vetor.pop();
console.log(vetor);

// Shift - Remove o primeiro item do array.
vetor.shift();
console.log(vetor);

// Unshift - Adiciona um item ao início do array.
vetor.unshift('Liz');
console.log(vetor);

// Splice(início, qtd. removida, 'valor1', 'valor2', ...) - Remove ou adiciona elementos no array.
vetor.splice(1, 1, 'Lucas', 'Maria');
console.log(vetor);