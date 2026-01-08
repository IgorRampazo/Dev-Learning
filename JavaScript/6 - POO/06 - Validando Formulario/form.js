import CPF from './cpf.js';

class Form
{
   #form;
   #inputs;

   constructor()
   {
      this.#form = document.getElementById('form');
      this.#inputs = this.#form.querySelectorAll('input');
   }

   init()
   {
      this.#form.addEventListener('submit', (e) =>
      {
         e.preventDefault();

         if (this.validate())
            console.log("Formulário válido!");
      });

      this.#inputs.forEach(input =>
      {
         input.addEventListener('input', () =>
         {
            input.classList.remove('is-invalid');
         });
      });
   }

   #textOk(input) { return input.value.trim().length >= 3; }

   #mailOk(input) { return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(input.value); }

   #passwordOk(input) { return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/.test(input.value); }

   validate()
   {
      let isValid = true;

      this.#inputs.forEach(input =>
      {
         const value = input.value;

         if (input.name === 'cpf')
         {
            const cpf = new CPF(value);
            if (!cpf.ok())
            {
               input.classList.add('is-invalid');
               isValid = false;
            }
         }

         else if (input.name === 'name')
            if (!this.#textOk(input))
            {
               input.classList.add('is-invalid');
               isValid = false;
            }

         else if (input.name === 'email')
            if (!this.#mailOk(input))
            {
               input.classList.add('is-invalid');
               isValid = false;
            }

         else if (input.name === 'password')
            if (!this.#passwordOk(input))
            {
               input.classList.add('is-invalid');
               isValid = false;
               console.log("Senha inválida! Deve conter pelo menos 6 caracteres, incluindo uma letra maiúscula, uma minúscula e um número.");
            }

         else if (!value)
         {
            input.classList.add('is-invalid');
            isValid = false;
         }
      });

      return isValid;
   }
}

export default Form;