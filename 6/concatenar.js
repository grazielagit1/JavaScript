// Como concatenar Strings com variáveis:

// O operador + é um dos métodos mais comuns. Permite unir múltiplas strings ou
// combinar strings com variáveis. Por exemplo:

let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName; 
console.log(fullName); // John Doe

// Uma desvantagem de usar o operador +para concatenação de strings é que isso pode causar 
// problemas de espaçamento se você não gerenciar cuidadosamente o espaçamento entre as strings concatenadas:

// let firstName = "John";
// let lastName = "Doe";

// let fullName = firstName + lastName; 
// console.log(fullName); // JohnDoe

// Outra forma de concatenar strings é usando o método concat() do objeto String. 
// Este método permite unir duas ou mais strings em uma nova string.

// Na programação, uma função é um bloco reutilizável de código que executa
// uma tarefa específica e pode ser chamado com várias entradas.
// Um método é um tipo de função associada a um objeto, ou seja, ela opera
// sobre os dados contidos dentro desse objeto.

// Exemplo de como usr o método concat () para unir duas cadeias de texto:

let str1 = "Hello, ";
let str2 = "world!";

let result = str1.concat('', str2);
console.log(result); // Hello, world!