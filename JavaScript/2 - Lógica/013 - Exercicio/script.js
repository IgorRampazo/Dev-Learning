const elementos = [
   {tag: 'p', texto: 'Frase 1'},
   {tag: 'div', texto: 'Frase 2'},
   {tag: 'footer', texto: 'Frase 3'},
   {tag: 'section', texto: 'Frase 4'}
]

function create_element(element, value)
{
   let el = document.createElement(element).innerHTML = value;
   document.body.innerHTML += `${el} <br>`;
}

for (let i = 0; i < elementos.length; i++)
{
   let {tag, texto} = elementos[i];
   create_element(tag, texto);
}