let nome, sobrenome, anoNascimento, sexo, idade, teste
let anoAtual = new Date().getFullYear()

nome = prompt("Digite seu nome:");
sobrenome = prompt("Digite seu sobrenome:");
anoNascimento = prompt("Digite seu ano de nascimento:");
idade = parseInt(anoAtual) - parseInt(anoNascimento);
sexo = confirm("Seu sexo é masculino?");
sexo = sexo ? "Masculino" : "Feminino"

let pessoa = {
   nome: nome,
   sobrenome: sobrenome,
   idade: idade,
   anoNascimento: anoNascimento,
   sexo: sexo
};