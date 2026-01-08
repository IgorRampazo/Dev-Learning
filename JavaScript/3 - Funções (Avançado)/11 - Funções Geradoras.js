function *geradora1()
{
   yield 'Valor 1';
   yield 'Valor 2';
   yield 'Valor 3';
}

const g1 = geradora1();

console.log(g1.next().value); // Valor 1
console.log(g1.next().value); // Valor 2
console.log(g1.next().value); // Valor 3
console.log(g1.next()); // { value: undefined, done: true }

function *geradora2()
{
   let cont = 0;

   while (true)
      yield cont++;
}

const g2 = geradora2();

console.log(g2.next().value); // 0
console.log(g2.next().value); // 1
console.log(g2.next().value); // 2
console.log(g2.next().value); // 3
// ...

function *geradora3()
{
   yield *geradora2();
}

const g3 = geradora3();

console.log(g3.next().value); // 0
console.log(g3.next().value); // 1

console.log(`\n-------------------------\n`);

function *gerInfinite()
{
   let num = 0;

   while (true)
      yield num++;
}

const gInf = gerInfinite();

console.log(gInf.next().value); // 0
console.log(gInf.next().value); // 1
// Continua gerando valores infinitos...

function *gerFunction()
{
   yield function() { console.log('Vim do y1'); };
   return function() { console.log('Vim do return'); };
   yield function() { console.log('Vim do y2'); }; // Não será executado
}

const gFunc = gerFunction();

const f1 = gFunc.next().value;
const f2 = gFunc.next().value;
const f3 = gFunc.next().value;

f1(); // Vim do y1
f2(); // Vim do return
// f3(); // Não será executado

console.log(`\n-------------------------\n`);