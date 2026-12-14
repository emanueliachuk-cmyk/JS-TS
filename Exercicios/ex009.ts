const alunosEpais= [
    {nome: "carlos", idade: 19},
    {nome: "Daniel", idade: 43},
    {nome: "Felipe", idade: 10}
    ]

type FormaDePagamento = "pix" | "dinheiro" | "cartao";
type typeTeste = string | number;

const teste = (pagamento: FormaDePagamento)=>{
    if(pagamento === "pix") console.log("O pagamento Pix foi selecionado")
}

const resultado:typeTeste = "12";


teste("pix")

const adultos = alunosEpais.filter((item) => item.idade >= 18);
