Array.prototype.sum = function () 
{
   for (let i of this) 
      if (typeof i !== 'number' || isNaN(i)) 
         throw new Error('Array contains non-numeric values');

   return this.reduce((somatorio, currentValue) => somatorio + currentValue, 0);
};

try 
{
  console.log([1, 2, 3, 4, 5, 'a'].sum());
} 
catch (error) 
{
  console.error(error.message);
}

function soma(a, b)
{
   if (typeof a !== 'number' || typeof b !== 'number')
      throw new ReferenceError('Ambos argumentos devem ser números');

   return a + b;
}

try
{
   console.log(soma('a', 2));
}
 catch (error)
{
   console.error(error.message);
}