/* Variáveis */
let body = document.body;
let Name, Len_Name, Second_Letter_Name, Index_First_Letter_Name, Index_Last_Letter_Name, Last_3_Letter_Name, Words_In_Name, Uppercase_Name, Lowercase_Name;

/* Caixas Interativas */
Name = prompt('Informe seu nome "completo": ');

Len_Name = Name.length;
Second_Letter_Name = Name[1];
Index_First_Letter_Name = Name.indexOf(Name[0]);
Index_Last_Letter_Name = Name.indexOf(Name[Name.length - 1]);
Last_3_Letter_Name = Name.slice(-3);
Words_In_Name = Name.split(' ');
Uppercase_Name = Name.toUpperCase();
Lowercase_Name = Name.toLowerCase();

body.innerHTML = `
  <p>Nome completo: ${(Name) ? Name : "______"}</p>
  <p>Tamanho do nome: ${(Len_Name) ? Len_Name : "______"}</p>
  <p>2ª letra do nome: ${(Second_Letter_Name) ? Second_Letter_Name : "______"}</p>
  <p>Índice da primeira letra do nome: ${(Index_First_Letter_Name && Name) ? Index_First_Letter_Name : "______"}</p>
  <p>Índice da última letra do nome: ${(Index_Last_Letter_Name && Name) ? Index_Last_Letter_Name : "______"}</p>
  <p>Três últimas letras do nome: ${(Last_3_Letter_Name) ? Last_3_Letter_Name : "______"}</p>
  <p>Palavras no nome: ${(Words_In_Name.join(', ')) ? Words_In_Name.join(', ') : "______"}</p>
  <p>Nome maiúsculo: ${(Uppercase_Name) ? Uppercase_Name : "______"}</p>
  <p>Nome minúsculo: ${(Lowercase_Name) ? Lowercase_Name : "______"}</p>
`;