const form = document.querySelector('#form');
let User_List = document.querySelector('.user-list');
let users = [];

function create_user(user)
{
   let i_user = document.createElement('p');
   i_user.innerHTML = `<li>Nome: ${user.name} ${user.last_name} Email: ${user.email} Senha: ${user.password}</li>`;
   User_List.appendChild(i_user);
}


form.addEventListener('submit', (event) => 
{
   event.preventDefault();

   const Name = form.querySelector('.name').value;
   const Last_Name = form.querySelector('.last-name').value;
   const Email = form.querySelector('.email').value;
   const Password = form.querySelector('.password').value;

   let user =
   {
      name: Name,
      last_name: Last_Name,
      email: Email,
      password: Password
   }

   users.push(user);
   console.log(users);
   create_user(user);
});