String.prototype.upCase = function() 
{
   let i, result = '';

   for (i = 0; i < this.length; i++)
   {
      let char = this.charCodeAt(i);

      if (char >= 97 && char <= 122)
         result += String.fromCharCode(char - 32);
      else
         result += this[i];
   }

   return result;
}

let nome = 'UpperCase';

console.log(nome.upCase());