const random = (min, max) => {return Math.floor(Math.random() * (max - min) + min)};

/* while (random(1, 100) !== 1) 
{
    console.log('Não foi dessa vez!');
}

console.log('Acertou!'); */

let end = false

do
{
   if (random(0, 5) != 3)
      console.log('Não foi dessa vez!');
   
   else
      console.log('Acertou!'), end = true;

} while (!end);