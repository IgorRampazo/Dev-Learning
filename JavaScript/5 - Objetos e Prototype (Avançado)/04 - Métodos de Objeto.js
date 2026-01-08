// Object.assign(des, any) : Escreve o objeto de destino com as propriedades do objeto de origem
// Object.values(obj) : Retorna um array com os valores das propriedades enumeráveis de um objeto
// Object.entries(obj) : Retorna um array com os pares chave-valor das propriedades enumeráveis de um objeto
// Object.getOwnPropertyDescriptor(obj, prop) : Retorna um objeto que descreve a propriedade especificada de um objeto

// Já vi

// ? Object.freeze(obj) : congela o objeto, impedindo alterações em suas propriedades
// ? Object.keys(obj) : Retorna um array com os nomes das propriedades enumeráveis de um objeto
// ? Object.defineProperty(obj, prop, descriptor) : Define uma propriedade específica de um objeto com um descritor personalizado
// ? Object.defineProperties(obj, descriptors) : Define várias propriedades de um objeto com descritores personalizados

const Produto =
{
   nome: "Notebook",
   preco: 4589.90,
   desconto: 0.15
};

const link = Produto;

link.nome = "Computador";
console.log(Produto.nome); // Computador

const copia = Object.assign({}, Produto);
copia.nome = "Mouse";
console.log(Produto.nome); // Computador
console.log(copia.nome); // Mouse

const outraForma = { ...Produto };
outraForma.nome = "Teclado";
console.log(Produto.nome); // Computador
console.log(outraForma.nome); // Teclado

let obj1 = { a: 1, b: 2 };
let obj2 = { b: 3, c: 4 };

let valores = Object.values(obj1);
console.log(valores); // [1, 2]

let entradas = Object.entries(obj2);
console.log(entradas); // [['b', 3], ['c', 4]]

let descritor = Object.getOwnPropertyDescriptor(obj1, 'a');
console.log(descritor); // { value: 1, writable: true, enumerable: true, configurable: true }


let lista_usuarios =
[
   { nome: "João", idade: 30 },
   { nome: "Maria", idade: 25 },
   { nome: "Pedro", idade: 35 },
   { nome: "Ana", idade: 28 }
];

lista_usuarios.forEach(usuario =>
{
   Object.entries(usuario).forEach(([chave, valor]) =>
   {
      console.log(`${chave}: ${valor}`);
   });
})