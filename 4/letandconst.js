// Atribuição de variáveis com let e const

let score = 10;
console.log(score); // 10

score = 20;
console.log(score); // 20

// Por outro lado, const é usado para declarar variáveis cujo valor não pode ser alterado após a atribuição inicial.

const pi = 3.14;
console.log(pi); // 3.14

// Se tentarmos reatribuir um valor a uma variável declarada com const, ocorrerá um erro:
// pi = 3.14159; // Uncaught TypeError: Assignment to constant variable.