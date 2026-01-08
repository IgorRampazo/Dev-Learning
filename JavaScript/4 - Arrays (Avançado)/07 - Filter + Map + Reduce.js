let vet = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const sumEvenX2 = vet.filter(i => i % 2 === 0).map(i => i * 2).reduce((acc, i) => acc + i, 0);
console.log(somaDobroPares);

// ! filter -> [2, 4, 6, 8 , 10]
// ? map -> [4, 8, 12, 16, 20]
// * reduce -> 4 + 8 + 12 + 16 + 20 = 60