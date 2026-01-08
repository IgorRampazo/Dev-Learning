// ? Promises: Uma promise é um objeto que representa a eventual conclusão (ou falha) de uma operação assíncrona e seu valor resultante.
// Uma promise pode estar em um dos seguintes estados:
// * 1. Pendente (Pending): O estado inicial, nem cumprida nem rejeitada.
// * 2. Cumprida (Fulfilled): A operação foi concluída com sucesso.
// * 3. Rejeitada (Rejected): A operação falhou.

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

const promisses =
[
   'Primeiro Valor',
   connDB('Promisse 1', 2500),
   connDB('Promisse 2', 500),
   connDB('Promisse 3', 1000),
   connDB(1, 1000), // ← msg inválida (não string)
   'Outro Valor'
]

// ______________________ //
// * métodos de Promise * //

// ? [All] - Executa todas as promises e retorna os resultados em um array SE todas forem resolvidas com sucesso. Caso qualquer uma falhe, retorna erro.
// * [All]
Promise.all(promisses)
   .then(valor =>
   {
      console.log("[Promise.all]", valor);
   })
   .catch(erro =>
   {
      console.error("[Promise.all] Erro:", erro);
   });

// ? [allSettled] - Executa todas as promises e SEMPRE retorna os resultados, indicando se cada uma foi resolvida (fulfilled) ou rejeitada (rejected).
Promise.allSettled(promisses)
   .then(results =>
   {
      console.log("[Promise.allSettled]");
      results.forEach((result, index) =>
      {
         if (result.status === "fulfilled")
            console.log(`✔ Resultado ${index}:`, result.value);
         else
            console.warn(`✖ Erro ${index}:`, result.reason);
      });
   });

// ? [race] - Retorna o resultado da primeira promise a ser **resolvida ou rejeitada**. Ou seja, a que **terminar primeiro**, com sucesso ou erro.
Promise.race(promisses)
   .then(valor =>
   {
      console.log("[Promise.race] Venceu:", valor);
   })
   .catch(erro =>
   {
      console.error("[Promise.race] Rejeitada primeiro:", erro);
   });