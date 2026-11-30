
const verificarNotas = (
    notas: unknown[] | undefined
):
    | { sucesso: true; media: number }
    | { sucesso: false; erros: string[] } => {

    let erros: string[] = [];
    let soma: number = 0;

    if (notas === undefined
        || notas.length === 0
        || notas.every((nota) => nota === undefined || nota === null)
    ) {
        return {
            sucesso: false,
            erros: ["Nenhuma nota foi informada."]
        };
    }

    let contador:number = 0;

    for (const nota of notas) {
        contador++
        if(typeof nota !== "number" || !Number.isFinite(nota)) {

            erros.push(`O valor na posição ${contador} Não é um Número`);
            continue;
        }
        if (nota < 0) {
            erros.push(`A nota da posição ${contador} não pode ser negativa.`);

        }
        if (nota > 10) {
            erros.push(`A nota da posição ${contador} não pode ser maior que 10.`);
        }

        soma += nota;
    }

    if (erros.length > 0) {
        return {
            sucesso: false,
            erros
        };
    }

    return {
        sucesso: true,
        media: soma / notas.length
    };
};

const resultado = verificarNotas([undefined]);

if (resultado.sucesso) {

    if (resultado.media >= 7) {
        console.log("Aprovado");
    } else if (resultado.media >= 5) {
        console.log("Recuperação");
    } else {
        console.log("Reprovado");
    }

    console.log(`Nota obtida: ${resultado.media.toFixed(2)}`);

} else {
    for (const erro of resultado.erros) {
        console.log(`Erro: ${erro}`);
    }
}
