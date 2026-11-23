const numeros = [-1, 12, 5, 89, 23, 9, 45, 23, 7, 100, 34, -230, 245, 101, 244, 3];


let maior = numeros[0];
let menor = numeros[0];
let segundoMaior = -Infinity;
let segundoMenor = Infinity;

for (let i = 0; i < numeros.length; i++) {


    if (numeros[i] > maior) {
        segundoMaior = maior;
        maior = numeros[i];
    }
    if (numeros[i] < menor) {
        segundoMenor = menor;
        menor = numeros[i];
    }

    if(numeros[i] > segundoMaior && numeros[i] < maior) segundoMaior = numeros[i];
    if(numeros[i] < segundoMenor && numeros[i] > menor) segundoMenor = numeros[i];

}

if(menor === maior) menor = null;

console.log(`Maior numero: ${maior}`);

if (segundoMaior === -Infinity){

    console.log("Não tem segundo maior")
}else{
console.log(`Segundo Maior numero: ${segundoMaior}`);
}
if(segundoMenor === Infinity){

    console.log("Não tem segundo menor")
}else{
    console.log(`Segundo Menor numero: ${segundoMenor}`);
}

if(menor !== null){

    console.log(`Menor numero: ${menor}`);

}
