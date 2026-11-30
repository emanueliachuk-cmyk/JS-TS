

const superVericador = (nome) => {
    if(typeof nome !== "string") return console.log("Erro Foi digitado um numero");
    if (!nome || nome.trim() === "") return console.log("Erro: O nome não pode ficar vazio.");
    if (/\d/.test(nome)) return console.log("Erro: O nome não pode conter números.");
    if (/[^a-zA-ZÀ-ÿ\s]/.test(nome)) return console.log("Erro: O nome não pode conter caracteres especiais.");
    if (nome.trim().length < 3) return console.log("Erro: O nome deve ter pelo menos 3 letras.");

    console.log(`Nome "${nome.trim()}" validado com sucesso!`);
    return true;

}

superVericador(123);
