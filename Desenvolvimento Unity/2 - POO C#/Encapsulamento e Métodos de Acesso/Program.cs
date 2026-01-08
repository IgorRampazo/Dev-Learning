using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Encapsulamento_e_Métodos_de_Acesso
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Pessoa p1 = new Pessoa(null, "Andrade", 2005);
            Pessoa p2 = new Pessoa("Igor", "Rampazo", 2005);

            Console.WriteLine($"Nome completo: {(p1.Get_full_name() ?? "Sem nome")} Idade: {p1.Get_idade()}");
            Console.WriteLine($"Nome completo: {(p2.Get_full_name() ?? "Sem nome")} Idade: {p2.Get_idade()}");
        }
    }
}
