let form = document.getElementById('form');
let input = document.querySelector('.work');
let list = document.querySelector('.list');
let works = [];

form.addEventListener('submit', (e) => 
{
   e.preventDefault();
   
   let work = input.value.trim();
   if (!work) return;
   works.push(work);
   input.value = ''; 
   setList();
});

function setList() 
{
   list.innerHTML = '';

   if (works.length === 0)
      return list.innerHTML = '<li>Não há tarefas!</li>';

   works.forEach((work, index) => 
   {
      let item = document.createElement('li');
      item.innerHTML = `<span>${work}</span> <i class="bi bi-x-circle"></i>`;
      list.appendChild(item);

      item.querySelector('.bi-x-circle').addEventListener('click', () => 
      {
         works.splice(index, 1);
         setList();
      });
   });
}