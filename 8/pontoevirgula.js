// Ponto e vírgula é opcional no JavaScript, mas é recomendado para evitar erros de interpretação.
//Exemplo:

let variableOne = 5;
let variableTwo = 10;

// Nesse código, o ; é usado para dizer que as afirmações tem fim.
// o JavaScript possui uma inserção automática de ponto e vírgula (ASI), que adiciona pontos e vírgulas
//  automaticamente quando o código é interpretado. No entanto, isso pode levar a erros inesperados se não for
//  usado corretamente.

// Por exemplo, uma quebra de linha após uma instrução return pode causar um comportamento inesperado:

function getValue() {
    return
    {
        value: 42
    };
}
// Aqui, o ASI insere um ponto e vírgula após o return, fazendo com que a função retorne undefined em vez
//  do objeto esperado.

 function getValue() {
  return {
    value: 42
  };
}

// Isso mostra por que quebras de linha e limites de declarações nem sempre são a mesma coisa.