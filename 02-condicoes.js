// ===================================
// 02 - ESTRUTURAS CONDICIONAIS
// ===================================
// Execute com: node 02-condicoes.js

console.log("=== ESTRUTURAS CONDICIONAIS ===\n");

// 1. IF SIMPLES
console.log("1. IF SIMPLES:");

let idade = 18;
console.log(`Idade: ${idade}`);

if (idade >= 18) {
    console.log("Você é maior de idade!");
}
console.log();

// 2. IF-ELSE
console.log("2. IF-ELSE:");

let temperatura = 25;
console.log(`Temperatura: ${temperatura}°C`);

if (temperatura > 30) {
    console.log("Está muito quente!");
} else {
    console.log("Temperatura agradável.");
}
console.log();

// 3. IF-ELSE IF-ELSE
console.log("3. IF-ELSE IF-ELSE:");

let nota = 8.5;
console.log(`Nota: ${nota}`);

if (nota >= 9) {
    console.log("Excelente!");
} else if (nota >= 7) {
    console.log("Bom!");
} else if (nota >= 5) {
    console.log("Regular.");
} else {
    console.log("Precisa melhorar.");
}
console.log();

// 4. OPERADORES DE COMPARAÇÃO
console.log("4. OPERADORES DE COMPARAÇÃO:");

let a = 10;
let b = "10";

console.log(`a = ${a} (${typeof a})`);
console.log(`b = ${b} (${typeof b})`);
console.log();

console.log("a == b (igualdade):", a == b);   // true (converte tipos)
console.log("a === b (igualdade estrita):", a === b); // false (não converte tipos)
console.log("a != b (diferente):", a != b);   // false
console.log("a !== b (diferente estrito):", a !== b); // true
console.log("a > 5:", a > 5);    // true
console.log("a < 20:", a < 20);  // true
console.log("a >= 10:", a >= 10); // true
console.log("a <= 9:", a <= 9);  // false
console.log();

// 5. OPERADORES LÓGICOS
console.log("5. OPERADORES LÓGICOS:");

let temCarteira = true;
let maiorIdade = true;
let temCarro = false;

console.log(`Tem carteira: ${temCarteira}`);
console.log(`Maior de idade: ${maiorIdade}`);
console.log(`Tem carro: ${temCarro}`);
console.log();

// AND (&&) - todas as condições devem ser verdadeiras
if (temCarteira && maiorIdade) {
    console.log("Pode dirigir!");
}

// OR (||) - pelo menos uma condição deve ser verdadeira
if (temCarro || temCarteira) {
    console.log("Tem algum meio de transporte ou pode dirigir!");
}

// NOT (!) - inverte o valor booleano
if (!temCarro) {
    console.log("Não tem carro.");
}
console.log();

// 6. SWITCH-CASE
console.log("6. SWITCH-CASE:");

let diaSemana = 3;
console.log(`Dia da semana (número): ${diaSemana}`);

switch (diaSemana) {
    case 1:
        console.log("Segunda-feira");
        break;
    case 2:
        console.log("Terça-feira");
        break;
    case 3:
        console.log("Quarta-feira");
        break;
    case 4:
        console.log("Quinta-feira");
        break;
    case 5:
        console.log("Sexta-feira");
        break;
    case 6:
        console.log("Sábado");
        break;
    case 7:
        console.log("Domingo");
        break;
    default:
        console.log("Dia inválido");
}
console.log();

// 7. SWITCH COM STRINGS
console.log("7. SWITCH COM STRINGS:");

let cor = "azul";
console.log(`Cor escolhida: ${cor}`);

switch (cor) {
    case "vermelho":
        console.log("Cor quente!");
        break;
    case "azul":
    case "verde":
        console.log("Cor fria!");
        break;
    case "amarelo":
        console.log("Cor neutra!");
        break;
    default:
        console.log("Cor não reconhecida.");
}
console.log();

// 8. OPERADOR TERNÁRIO
console.log("8. OPERADOR TERNÁRIO:");

let pontos = 85;
console.log(`Pontos: ${pontos}`);

// Sintaxe: condição ? valorSeVerdadeiro : valorSeFalso
let resultado = pontos >= 70 ? "Aprovado" : "Reprovado";
console.log("Resultado:", resultado);

// Ternário aninhado (use com moderação)
let categoria = pontos >= 90 ? "Excelente" : 
               pontos >= 70 ? "Bom" : 
               pontos >= 50 ? "Regular" : "Insuficiente";
console.log("Categoria:", categoria);
console.log();

// 9. VALORES TRUTHY E FALSY
console.log("9. VALORES TRUTHY E FALSY:");

// Valores falsy: false, 0, "", null, undefined, NaN
let valores = [false, 0, "", null, undefined, NaN, "texto", 1, [], {}];

valores.forEach((valor, index) => {
    if (valor) {
        console.log(`Valor ${index} (${valor}) é truthy`);
    } else {
        console.log(`Valor ${index} (${valor}) é falsy`);
    }
});
console.log();

// 10. EXEMPLO PRÁTICO - CALCULADORA SIMPLES
console.log("10. EXEMPLO PRÁTICO - CALCULADORA:");

let num1 = 15;
let num2 = 4;
let operacao = "+";

console.log(`${num1} ${operacao} ${num2} = ?`);

switch (operacao) {
    case "+":
        console.log("Resultado:", num1 + num2);
        break;
    case "-":
        console.log("Resultado:", num1 - num2);
        break;
    case "*":
        console.log("Resultado:", num1 * num2);
        break;
    case "/":
        if (num2 !== 0) {
            console.log("Resultado:", num1 / num2);
        } else {
            console.log("Erro: Divisão por zero!");
        }
        break;
    default:
        console.log("Operação inválida!");
}
console.log();

// 11. VALIDAÇÃO DE DADOS
console.log("11. VALIDAÇÃO DE DADOS:");

let email = "usuario@email.com";
let senha = "123456";

console.log(`Email: ${email}`);
console.log(`Senha: ${"*".repeat(senha.length)}`);

// Validação simples
if (email && email.includes("@") && senha && senha.length >= 6) {
    console.log("Dados válidos para login!");
} else {
    console.log("Dados inválidos:");
    if (!email || !email.includes("@")) {
        console.log("- Email inválido");
    }
    if (!senha || senha.length < 6) {
        console.log("- Senha deve ter pelo menos 6 caracteres");
    }
}
console.log();

console.log("=== FIM DO EXEMPLO ===");
console.log("Próximo arquivo: 03-repeticoes.js");