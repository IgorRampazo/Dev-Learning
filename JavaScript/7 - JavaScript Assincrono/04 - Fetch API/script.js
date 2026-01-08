const links = document.querySelectorAll('.link');
const result = document.querySelector('.result');

async function getContent(url)
{
   return fetch(url)
      .then(resp =>
      {
         if (resp.status != 200)
            throw new Error('Erro 404 nosso');

         return resp.text();
      })
      .catch(error =>
      {
         console.log(error);
         return 'Erro ao carregar conteúdo.';
      });
}

document.addEventListener('DOMContentLoaded', () =>
{
   links.forEach(link =>
   {
      link.addEventListener('click', async (e) =>
      {
         e.preventDefault();
         const url = link.getAttribute('href');
         const content = await getContent(url);
         result.innerHTML = content;
      });
   });
});