import {validarCadastro} from "./Validador007.ts";


let resultado = validarCadastro("A1", "teste.com", -Infinity);

if(resultado.sucesso) {
    console.log(resultado.mensagem);
}else{
    console.log(resultado.mensagem)
    for (const resultadoElement of resultado.erros) {
        console.log(`Erro: ${resultadoElement}`);
    }
}
