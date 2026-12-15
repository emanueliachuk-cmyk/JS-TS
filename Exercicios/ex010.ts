const idades: number[] = [12, 18, 25, 15, 30, 9];
// const nomes: string[] = ["Eduardo Barros","Júlio Batista","Maria Reis","Alice Braga","Silas Albuquerque"];

const resultado1 = idades
    .filter((item) => item > 15)
    .map(item => item * 2)
    .filter((item) => item % 10 === 0)
    .map((item) => String(item.toString()))
    

console.log(resultado1)