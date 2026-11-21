const palavra = "Ola ,pessoa  l 222!!!";

let palavraLimpa = (palavra
    .replace(/ /g, "")
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?0-9]/g, "")
)
let i = 0;

while (palavraLimpa[i] !== undefined) i++;

console.log(i);

console.log(palavraLimpa);
