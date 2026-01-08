let cpf = '53904581848'
let telefone  = '18996830946'

const Rg_Txt = /[a-zA-z]/g;

if (Rg_Txt.test(cpf))
   console.log('CPF contém caracteres inválidos');

else
{
   if (Rg_Txt.test(telefone))
      console.log('Telefone contém caracteres inválidos');

   else
   {
      let C_p1 = cpf.slice(0, 3);
      let C_p2 = cpf.slice(3, 6);
      let C_p3 = cpf.slice(6, 9);
      let C_p4 = cpf.slice(9, 11);

      let T_p1 = telefone.slice(0, 2);
      let T_p2 = telefone.slice(2, 7);
      let T_p3 = telefone.slice(7, 11);

      console.log('---------------------------------');
      console.log(`CPF: ${C_p1}.${C_p2}.${C_p3}-${C_p4}`);
      console.log(`Telefone: (${T_p1}) ${T_p2}-${T_p3}`);
      console.log('---------------------------------');

      let st_p1 = `${nome.replace(nome.slice(0, 3), `(${nome.slice(0, 3)})`)}`;

      console.log(st_p1);
   }
}