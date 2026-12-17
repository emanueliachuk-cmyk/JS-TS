// Cria uma função genérica (<T> funciona como um molde flexível para qualquer tipo).
// Ela recebe uma 'lista' de itens do tipo T (T[]) e promete devolver um item do tipo T ou 'undefined' (caso a lista esteja vazia).
function pegarPrimeiro<T>(lista: T[]): T | undefined {
    // Retorna o primeiro elemento da lista (posição 0).
    return lista[0];
}

// Chama a função passando um array com um objeto de pessoa.
// O TypeScript detecta automaticamente que <T> é { nome: string; idade: number }.
const resultadoGenerics = pegarPrimeiro([{ nome: "Emanuel", idade: 18 }]);

// Chama a mesma função passando um array com um objeto vazio {}.
// Aqui, o <T> assume o tipo de um objeto vazio ({}) e devolve esse objeto.
// (Nota: se você passasse um array totalmente vazio [], aí sim o retorno seria undefined).
const resultadoGenerics2 = pegarPrimeiro([{}]);

// Imprime no console o primeiro resultado: { nome: 'Emanuel', idade: 18 }
console.log(resultadoGenerics);

// Imprime no console o segundo resultado: {}
console.log(resultadoGenerics2);
