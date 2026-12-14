
type teste = "entrada" | "saida"


interface Transacoes {
    tipo: teste;
    valor: number;
}


interface Transacoes {
    tipo: teste;
    valor: number;
}
const transacoes: Transacoes[] = [
    { tipo: "entrada", valor: 100 },
    { tipo: "saida", valor: 30 },
    { tipo: "saida", valor: 30 },
    { tipo: "entrada", valor: 50 },
    { tipo: "entrada", valor: 50 }
];


const resumo = transacoes.reduce((acumulador, transacao) => {
    if (transacao.tipo === "entrada") {
        acumulador.entrada += transacao.valor;
    } else if (transacao.tipo === "saida") {
        acumulador.saida += transacao.valor;
    }
    return acumulador;
}, { entrada: 0, saida: 0 }); // O cofrinho agora é um OBJETO!

console.log(resumo);
console.log(`Valor final: ${resumo.entrada - resumo.saida}`);
// Resultado final: { entrada: 150, saida: 30 }


