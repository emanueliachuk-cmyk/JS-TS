export const validarCadastro = (
    nome: string,
    email: string,
    idade: number

):
    | { sucesso: true; mensagem: string }
    | { sucesso: false; erros: string[]; mensagem: string } => {

    const erros: string[] = [];
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(Number.isFinite(idade) && !Number.isInteger(idade)) erros.push("Voçê digitou um numero com casas decimas")
    if(Math.abs(idade) === Infinity)erros.push("A idade deve ser um número inteiro válido.");
    if (typeof nome !== "string" || nome.trim().length === 0) erros.push("O nome não pode ficar vazio.");


    if (typeof nome === "string") {
        if (nome.trim().length < 3) {
            erros.push("O nome deve ter pelo menos 3 caracteres.");
        }
        if (/\d/.test(nome)) {
            erros.push("O nome não pode conter números.");
        }
    }

    if (idade == null || typeof idade !== "number" || Number.isNaN(idade)) erros.push("A idade precisa ser informada.");


    if (Number.isFinite(idade) && idade < 18) erros.push("É necessário ter 18 anos ou mais.");


    if (typeof email !== "string" || email.trim().length === 0) erros.push("O e-mail não pode ficar vazio.");


    if (typeof email === "string" && !emailRegex.test(email.trim())) erros.push("E-mail em formato inválido.");




    if (erros.length > 0) return { sucesso: false, erros, mensagem: "cadastro reprovado" };


    return {
        sucesso: true,
        mensagem: "Cadastro aprovado!"
    };
};