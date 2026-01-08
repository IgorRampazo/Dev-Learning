/* fetch('Pessoas.json')
   .then(resp => resp.json())
   .then(json => loadElementsPage(json.Pessoas)); */

axios.get('Pessoas.json')
   .then(resp => loadElementsPage(resp.data.Pessoas));

function loadElementsPage(json)
{
   const table = document.createElement('table');

   json.forEach(p =>
   {
      const tr = document.createElement('tr');

      Object.keys(p).forEach(key =>
      {
         const td = document.createElement('td');
         td.innerText = p[key];
         tr.appendChild(td);
      });

      table.appendChild(tr);
   });

   document.body.appendChild(table);
}