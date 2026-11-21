
import { faker } from "@faker-js/faker/locale/pt_BR";
import { writeFileSync } from "node:fs";

// Quantidade de nomes que queremos gerar
const quantidade = 1_000;

// Nossa lista de nomes
const nomes = [];

console.log("Gerando nomes...");

for (let i = 0; i < quantidade; i++) {
    const nome = faker.person.fullName();
    nomes.push(nome);
}

// Salvando os nomes em um arquivo
writeFileSync("nomes.json", JSON.stringify(nomes));

console.log(`${nomes.length} nomes gerados!`);
