function rand(min, max)
{
   min *= 1000;
   max *= 1000;
   return Math.floor(Math.random() * (max - min) + min);
}

// #region [connDB]
function connDB(msg, time)
{
   return new Promise((resolve, reject) => 
   {
      setTimeout(() =>
      {
         if (msg.length === 0 || typeof msg !== "string")
            reject("Mensagem inválida!");

         if (time > 2999)
            reject("Tempo de conexão excedido!");

         resolve(msg);

      }, time);
   });
}
// #endregion

let promisses =
[
   connDB('Fase 1', rand(1, 5)),
   connDB('Fase 2', rand(1, 5)),
   connDB('Fase 3', rand(1, 5))
]
async function executar()
{
   const results = await Promise.allSettled(promisses);

   for (let r of results)
      console.log(r)
}

executar();