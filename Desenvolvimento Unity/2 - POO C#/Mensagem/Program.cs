using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Mensagem
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Frase f = new Frase();

            Console.WriteLine(f.GetRandFrase());
        }
    }
}