function Conta(agencia, conta, saldo)
{
   this.agencia = agencia;
   this.conta = conta;
   this.saldo = saldo || 0;
}

Conta.prototype.depositar = function(valor)
{
   this.saldo += valor;
   console.log(`Depósito de R$ ${valor} realizado com sucesso!\n`);
}

Conta.prototype.sacar = function(valor)
{
   if (valor > this.saldo || valor <= 0)
   {
      console.log(`Saque de R$ ${valor} não realizado. Saldo insuficiente ou valor inválido.\n`);
      this.ver_saldo();
      return;
   }

   this.saldo -= valor;
   console.log(`Saque de R$ ${valor} realizado com sucesso!\n`);
}

Conta.prototype.ver_saldo = function()
{
   console.log(`Agência/Conta: ${this.agencia}/${this.conta}`);
   console.log(`Saldo atual: R$ ${this.saldo.toFixed(2)}\n`);
}

function CC(agencia, conta, saldo, limite)
{
   Conta.call(this, agencia, conta, saldo);
   this.limite = limite;
}

CC.prototype = Object.create(Conta.prototype);
CC.prototype.constructor = CC;

CC.prototype.sacar = function sacar(valor)
{
   if (valor > (this.saldo + this.limite) || valor <= 0)
   {
      console.log(`Saque de R$ ${valor} não realizado. Saldo insuficiente ou valor inválido.\n`);
      this.ver_saldo();
      return;
   }

   this.saldo -= valor;
   console.log(`Saque de R$ ${valor} realizado com sucesso!\n`);
}

const c = new CC('0001', '12345-6', 1000, 500);
c.depositar(200);
c.sacar(1200);
c.sacar(300);
c.ver_saldo();

function CP(agencia, conta, saldo)
{
   Conta.call(this, agencia, conta, saldo);
}

CP.prototype = Object.create(Conta.prototype);
CP.prototype.constructor = CP;

const cp = new CP('0001', '65432-1', 500);
cp.depositar(100);
cp.sacar(600);
cp.sacar(400);