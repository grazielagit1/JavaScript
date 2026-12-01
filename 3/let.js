// Se fizermos:

let age;
console.log(age); // undefined

// A variável age foi declarada, mas não foi inicializada com nenhum valor. 
// Portanto, seu valor é undefined, indicando que ela não possui um valor definido.

// Se fizermos:

let number = 25;
console.log(number); // 25

// A variável number foi declarada e inicializada com o valor 25.

//Reatribuindo um valor a uma variável:

let string = "Hi!!";
console.log(string); // Hi!!

string = "Hello!!";
console.log(string); // Hello!!

//  Ao usar a reatribuição, você só precisa referenciar o nome da variável.
// Permite que você altere o valor armazenado na variável sem precisar declará-la novamente com let, e
// permite atualizar e alterar o valor armazenado em uma variável enquanto seu programa está em execução.
// Exemplo: Atualizar pontos em um jogo, alterar o status de um pedido em um sistema de e-commerce, 
// ou modificar o conteúdo de uma variável com base em entradas do usuário.

// Nomeação de variáveis:
// Podem começar com letras, cifrão ($) ou sublinhado (_), mas não podem começar com números.

// Valid variable names:

let name;
let $price;
let _count;

// Invalid variable names:

// let 1stName; // Invalid: starts with a number
// let my-variable; // Invalid: contains a hyphen
// let class; // Invalid: reserved keyword

// Variáveis são sensíveis a maiúsculas e minúsculas, então "myVariable" e "myvariable" seriam consideradas variáveis diferentes.

let date = "2023-06-15";
let Date = "2023-07-15"; // É válido mas não recomendado, pois "Date" é um objeto global do JavaScript. Evite usar nomes de objetos ou funções nativos para evitar confusão.
console.log(date); // 2023-06-15
console.log(Date); // 2023-07-15