// ===================================
// 01 - VARIÁVEIS E TIPOS DE DADOS
// ===================================
// Execute com: node 01-variaveis-tipos.js

console.log("=== VARIÁVEIS E TIPOS DE DADOS ===\n");

// 1. DECLARAÇÃO DE VARIÁVEIS
console.log("1. DECLARAÇÃO DE VARIÁVEIS:");

// var - escopo global/função (evitar usar)
var nome = "João";

// let - escopo de bloco (recomendado)
let idade = 25;

// const - constante, não pode ser reatribuída
const PI = 3.14159;

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("PI:", PI);
console.log();

// 2. TIPOS DE DADOS PRIMITIVOS
console.log("2. TIPOS DE DADOS PRIMITIVOS:");

// String (texto)
let texto = "Olá, mundo!";
let textoComAspas = 'JavaScript é incrível';
let templateString = `Meu nome é ${nome} e tenho ${idade} anos`;

console.log("String simples:", texto);
console.log("String com aspas simples:", textoComAspas);
console.log("Template string:", templateString);

// Number (números)
let numeroInteiro = 42;
let numeroDecimal = 3.14;
let numeroNegativo = -10;

console.log("Número inteiro:", numeroInteiro);
console.log("Número decimal:", numeroDecimal);
console.log("Número negativo:", numeroNegativo);

// Boolean (verdadeiro/falso)
let verdadeiro = true;
let falso = false;

console.log("Verdadeiro:", verdadeiro);
console.log("Falso:", falso);

// Undefined (não definido)
let naoDefinido;
console.log("Não definido:", naoDefinido);

// Null (nulo)
let nulo = null;
console.log("Nulo:", nulo);
console.log();

// 3. VERIFICANDO TIPOS
console.log("3. VERIFICANDO TIPOS COM typeof:");
console.log("typeof texto:", typeof texto);
console.log("typeof numeroInteiro:", typeof numeroInteiro);
console.log("typeof verdadeiro:", typeof verdadeiro);
console.log("typeof naoDefinido:", typeof naoDefinido);
console.log("typeof nulo:", typeof nulo); // Curiosidade: retorna "object"
console.log();

// 4. CONVERSÃO DE TIPOS
console.log("4. CONVERSÃO DE TIPOS:");

// String para Number
let textoNumero = "123";
let numeroConvertido = Number(textoNumero);
let numeroParseInt = parseInt("456");
let numeroParseFloat = parseFloat("78.9");

console.log("String '123' convertida para número:", numeroConvertido);
console.log("parseInt('456'):", numeroParseInt);
console.log("parseFloat('78.9'):", numeroParseFloat);

// Number para String
let numero = 789;
let numeroParaTexto = String(numero);
let numeroToString = numero.toString();

console.log("Número 789 convertido para string:", numeroParaTexto);
console.log("Usando toString():", numeroToString);

// Boolean para String
let boolParaTexto = String(true);
console.log("Boolean true para string:", boolParaTexto);
console.log();

// 5. OPERAÇÕES BÁSICAS
console.log("5. OPERAÇÕES BÁSICAS:");

let a = 10;
let b = 3;

console.log(`a = ${a}, b = ${b}`);
console.log("Soma (a + b):", a + b);
console.log("Subtração (a - b):", a - b);
console.log("Multiplicação (a * b):", a * b);
console.log("Divisão (a / b):", a / b);
console.log("Resto da divisão (a % b):", a % b);
console.log("Potenciação (a ** b):", a ** b);
console.log();

// 6. CONCATENAÇÃO DE STRINGS
console.log("6. CONCATENAÇÃO DE STRINGS:");

let primeiroNome = "Maria";
let sobrenome = "Silva";

// Concatenação com +
let nomeCompleto1 = primeiroNome + " " + sobrenome;
console.log("Com operador +:", nomeCompleto1);

// Template string (recomendado)
let nomeCompleto2 = `${primeiroNome} ${sobrenome}`;
console.log("Com template string:", nomeCompleto2);
console.log();

// 7. INCREMENTO E DECREMENTO
console.log("7. INCREMENTO E DECREMENTO:");

let contador = 5;
console.log("Contador inicial:", contador);

contador++; // Pós-incremento
console.log("Após contador++:", contador);

++contador; // Pré-incremento
console.log("Após ++contador:", contador);

contador--; // Pós-decremento
console.log("Após contador--:", contador);

--contador; // Pré-decremento
console.log("Após --contador:", contador);
console.log();

console.log("=== FIM DO EXEMPLO ===");
console.log("Próximo arquivo: 02-condicoes.js");