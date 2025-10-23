// ===================================
// 03 - ESTRUTURAS DE REPETIÇÃO
// ===================================
// Execute com: node 03-repeticoes.js

console.log("=== ESTRUTURAS DE REPETIÇÃO ===\n");

// 1. FOR TRADICIONAL
console.log("1. FOR TRADICIONAL:");

console.log("Contando de 1 a 5:");
for (let i = 1; i <= 5; i++) {
    console.log(`Número: ${i}`);
}
console.log();

console.log("Contando de 10 a 1 (decrescente):");
for (let i = 10; i >= 1; i--) {
    console.log(`Número: ${i}`);
}
console.log();

console.log("Números pares de 0 a 10:");
for (let i = 0; i <= 10; i += 2) {
    console.log(`Par: ${i}`);
}
console.log();

// 2. WHILE
console.log("2. WHILE:");

let contador = 1;
console.log("Contando com while até 5:");
while (contador <= 5) {
    console.log(`Contador: ${contador}`);
    contador++;
}
console.log();

// Exemplo com condição mais complexa
let numero = 1;
console.log("Dobrando números até passar de 100:");
while (numero <= 100) {
    console.log(`Número: ${numero}`);
    numero *= 2;
}
console.log();

// 3. DO-WHILE
console.log("3. DO-WHILE:");

let tentativas = 0;
console.log("Simulando tentativas (executa pelo menos uma vez):");
do {
    tentativas++;
    console.log(`Tentativa ${tentativas}`);
} while (tentativas < 3);
console.log();

// Diferença entre while e do-while
let condicaoFalsa = false;
console.log("Testando do-while com condição falsa:");
do {
    console.log("Esta linha será executada uma vez, mesmo com condição falsa");
} while (condicaoFalsa);
console.log();

// 4. FOR...IN (para objetos)
console.log("4. FOR...IN (para objetos):");

let pessoa = {
    nome: "Ana",
    idade: 30,
    cidade: "São Paulo",
    profissao: "Desenvolvedora"
};

console.log("Propriedades do objeto pessoa:");
for (let propriedade in pessoa) {
    console.log(`${propriedade}: ${pessoa[propriedade]}`);
}
console.log();

// 5. FOR...OF (para arrays e iteráveis)
console.log("5. FOR...OF (para arrays):");

let frutas = ["maçã", "banana", "laranja", "uva", "manga"];

console.log("Lista de frutas:");
for (let fruta of frutas) {
    console.log(`Fruta: ${fruta}`);
}
console.log();

// For...of com strings
let palavra = "JavaScript";
console.log(`Letras da palavra "${palavra}":`);
for (let letra of palavra) {
    console.log(`Letra: ${letra}`);
}
console.log();

// 6. BREAK E CONTINUE
console.log("6. BREAK E CONTINUE:");

console.log("Usando BREAK (para quando encontra 7):");
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        console.log("Encontrou 7, parando o loop!");
        break;
    }
    console.log(`Número: ${i}`);
}
console.log();

console.log("Usando CONTINUE (pula números pares):");
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue; // Pula para a próxima iteração
    }
    console.log(`Número ímpar: ${i}`);
}
console.log();

// 7. LOOPS ANINHADOS
console.log("7. LOOPS ANINHADOS:");

console.log("Tabuada do 1 ao 3:");
for (let i = 1; i <= 3; i++) {
    console.log(`\nTabuada do ${i}:`);
    for (let j = 1; j <= 5; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}
console.log();

// 8. EXEMPLO PRÁTICO - SOMA DE NÚMEROS
console.log("8. EXEMPLO PRÁTICO - SOMA DE NÚMEROS:");

let numeros = [10, 25, 30, 15, 40];
let soma = 0;

console.log("Números:", numeros);
for (let numero of numeros) {
    soma += numero;
    console.log(`Adicionando ${numero}, soma atual: ${soma}`);
}
console.log(`Soma total: ${soma}`);
console.log();

// 9. ENCONTRANDO ELEMENTOS
console.log("9. ENCONTRANDO ELEMENTOS:");

let nomes = ["João", "Maria", "Pedro", "Ana", "Carlos"];
let nomeProcurado = "Pedro";

console.log("Lista de nomes:", nomes);
console.log(`Procurando por: ${nomeProcurado}`);

let encontrado = false;
let posicao = -1;

for (let i = 0; i < nomes.length; i++) {
    if (nomes[i] === nomeProcurado) {
        encontrado = true;
        posicao = i;
        break;
    }
}

if (encontrado) {
    console.log(`${nomeProcurado} encontrado na posição ${posicao}`);
} else {
    console.log(`${nomeProcurado} não foi encontrado`);
}
console.log();

// 10. CONTANDO OCORRÊNCIAS
console.log("10. CONTANDO OCORRÊNCIAS:");

let texto = "JavaScript é uma linguagem de programação JavaScript";
let letraProcurada = "a";
let contador2 = 0;

console.log(`Texto: "${texto}"`);
console.log(`Contando ocorrências da letra "${letraProcurada}":`);

for (let letra of texto.toLowerCase()) {
    if (letra === letraProcurada) {
        contador2++;
    }
}

console.log(`A letra "${letraProcurada}" aparece ${contador2} vezes`);
console.log();

// 11. CRIANDO PADRÕES
console.log("11. CRIANDO PADRÕES:");

console.log("Pirâmide de asteriscos:");
for (let i = 1; i <= 5; i++) {
    let linha = "";
    // Adiciona espaços
    for (let j = 1; j <= 5 - i; j++) {
        linha += " ";
    }
    // Adiciona asteriscos
    for (let k = 1; k <= i * 2 - 1; k++) {
        linha += "*";
    }
    console.log(linha);
}
console.log();

// 12. VALIDAÇÃO COM LOOPS
console.log("12. VALIDAÇÃO COM LOOPS:");

let senhas = ["123", "abc123", "senhaSegura123!", "12345"];

console.log("Validando senhas (mínimo 8 caracteres):");
for (let i = 0; i < senhas.length; i++) {
    let senha = senhas[i];
    if (senha.length >= 8) {
        console.log(`✓ Senha ${i + 1}: "${senha}" - VÁLIDA`);
    } else {
        console.log(`✗ Senha ${i + 1}: "${senha}" - INVÁLIDA (muito curta)`);
    }
}
console.log();

// 13. EXEMPLO COM WHILE - JOGO DE ADIVINHAÇÃO
console.log("13. SIMULAÇÃO DE JOGO DE ADIVINHAÇÃO:");

let numeroSecreto = 7;
let palpites = [3, 5, 7, 9]; // Simulando palpites do usuário
let tentativa = 0;
let acertou = false;

console.log("Número secreto escolhido! Tentando adivinhar...");

while (tentativa < palpites.length && !acertou) {
    let palpite = palpites[tentativa];
    tentativa++;
    
    console.log(`Tentativa ${tentativa}: ${palpite}`);
    
    if (palpite === numeroSecreto) {
        console.log("🎉 Parabéns! Você acertou!");
        acertou = true;
    } else if (palpite < numeroSecreto) {
        console.log("📈 Muito baixo! Tente um número maior.");
    } else {
        console.log("📉 Muito alto! Tente um número menor.");
    }
}

if (!acertou) {
    console.log(`😞 Não conseguiu adivinhar. O número era ${numeroSecreto}`);
}
console.log();

console.log("=== FIM DO EXEMPLO ===");
console.log("Próximo arquivo: 04-funcoes.js");