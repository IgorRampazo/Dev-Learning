function saudacao(nomeExterno) {
  return function(nomeInterno) {
    console.log('Olá, ' + nomeInterno);
  };
}

const saudar = saudacao();

console.log(saudar('Rafael')); // Olá, Rafael
console.log(saudar('Luís'));   // Olá, Luís
console.dir(saudar('Rafael'));