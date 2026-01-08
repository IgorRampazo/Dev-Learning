function create_user(id, name, email, password)
{
   return {
      id: id,
      username: name,
      email: email,
      password: password
   }
}

let users = [];

users.push(create_user(1, 'user1', 'user1@gmail.com', '123'));
users.push(create_user(2, 'user2', 'user2@gmail.com', '456'));

users.forEach(function(user) 
{
   console.log(`Id: ${user.id}, username: ${user.username}, email: ${user.email}, password: ${user.password}`);
});

let pet = 
{
   id: 3,
   name: 'dog',
   breed: 'Labrador',
   age: 5,

   fala()
   {
      console.log(`Olá, sou um ${this.breed} e tenho ${this.age} anos.`);
   },

   update_age()
   {
      this.age++;
   }
};

pet.fala();
pet.update_age();
pet.fala();