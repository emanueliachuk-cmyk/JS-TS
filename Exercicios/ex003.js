const nomes = [
    "Carlos",
    "Ana",
    "Pedro",
    "Carlos",
    "Mariana",
    "Ana",
    "Carlos",
    "João",
    "Pedro",
    "Ana"
];

let posicao = [];

const nome = "Ana";
let contador = 0;


for (let i = 0; i < nomes.length; i++) {

    if (nome === nomes[i]) {
        posicao.push(i);
        contador++;
    }
}

if (contador > 0){
    console.log(`Nome: ${nome} 
Quantidade: ${contador}`);
}else{
    console.log(`${nome}, Esse nome não existe na lista!`);
}

console.log(`O nome aparece nas posições: ${posicao}`);
