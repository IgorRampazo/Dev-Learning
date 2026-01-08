function saudacao(nome) {
   try 
   {
      if (!nome)
         throw new Error("O nome não pode estar vazio!");

      console.log(`Olá, ${nome}!`);
   }  
   catch (erro) 
   {
      console.error(`Erro: ${erro.message}`);
   } 
   finally
   {
      console.log("Tentativa de saudação concluída.");
   }
}

saudacao("Igor");
saudacao("");