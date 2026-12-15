type Aluno = {
    nome: string;
    idade: number;
    nota: number;
};

const alunos: Aluno[] = [
    { nome: "Eduardo", idade: 19, nota: 8.5 },
    { nome: "Eduardo", idade: 19, nota: 8.5 },
    { nome: "Maria", idade: 17, nota: 9.2 },
    { nome: "Maria", idade: 17, nota: 9.2 },
    { nome: "Carlos", idade: 21, nota: 5.5 },
    { nome: "Carlos", idade: 21, nota: 5.5 },
    { nome: "Carlos", idade: 21, nota: 5.5 },
    { nome: "Ana", idade: 20, nota: 7.8 },
    { nome: "Lucas", idade: 16, nota: 6.0 },
    { nome: "Beatriz", idade: 22, nota: 9.5 },
    { nome: "Rafael", idade: 18, nota: 4.5 },
    { nome: "Rafael", idade: 18, nota: 4.5 }
];


const resultado = alunos.filter((item) => (item.nome.includes("a") && (item.idade >= 18) && (item.nota >= 7)));

console.log(resultado)