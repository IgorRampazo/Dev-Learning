using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Principal;
using System.Text;
using System.Threading.Tasks;

namespace Encapsulamento_e_Métodos_de_Acesso
{
    internal class Pessoa
    {
        #region Atributos

        private String nome;
        private String sobrenome;
        private int nascimento;

        #endregion

        #region Constructor

        public Pessoa(String nome, String sobrenome, int nascimento)
        {
            this.nome = nome;
            this.sobrenome = sobrenome;
            this.nascimento = nascimento;
        }

        #endregion

        #region Getter(s)
        
        public String Get_nome() => nome;
        public String Get_sobrenome() => sobrenome;
        public int Get_nascimento() => nascimento;
        
        #endregion

        #region Setter(s)

        public String Set_nome(String nome) => this.nome = nome;
        public String Set_sobrenome(String sobrenome) => this.sobrenome = sobrenome;
        public int Set_nascimento(int nascimento) => this.nascimento = nascimento;
        
        #endregion

        #region Procedimentos

        public String Get_full_name()
        {
            if (nome == null || sobrenome == null)
                return null;

            return $"{nome} {sobrenome}";
        }

        public int Get_idade()
        {
            DateTime d = DateTime.Now;

            return d.Year - nascimento;
        }

        #endregion
    }
}