const produtos = [
    { nome: "Teclado", preco: 150 },
    { nome: "Mouse", preco: 80 },
    { nome: "Monitor", preco: 900 },
    { nome: "MonitorHD", preco: 900 },
    { nome: "Bancada", preco: 900 },
    { nome: "Headset", preco: 250 }
];

const resultadoProdutos = produtos
    .sort((a, b) =>
        // ordenação por múltiplos critérios
        b.preco - a.preco || a.nome.localeCompare(b.nome));

console.log(resultadoProdutos);