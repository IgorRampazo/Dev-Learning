using System;

namespace Mensagem
{
    internal class Frase
    {
        private string[] falas =
        {
            "Olá, Mundo!!!",
            "POO C# é muito bom",
            "Tecnology"
        };

        private static Random rd = new Random();

        public string GetRandFrase()
        {
            return falas[rd.Next(falas.Length)];
        }
    }
}