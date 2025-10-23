// ===================================
// 04 - FUNÇÕES E ESCOPO
// ===================================
// Execute com: node 04-funcoes.js

console.log("=== FUNÇÕES E ESCOPO ===\n");

// 1. DECLARAÇÃO DE FUNÇÃO TRADICIONAL
console.log("1. DECLARAÇÃO DE FUNÇÃO TRADICIONAL:");

// Função sem parâmetros
function saudar() {
    console.log("Olá! Bem-vindo ao JavaScript!");
}

// Chamando a função
saudar();
console.log();

// Função com parâmetros
function saudarPessoa(nome) {
    console.log(`Olá, ${nome}! Como você está?`);
}

saudarPessoa("Maria");
saudarPessoa("João");
console.log();

// Função com múltiplos parâmetros
function somar(a, b) {
    let resultado = a + b;
    console.log(`${a} + ${b} = ${resultado}`);
    return resultado; // Retorna o valor
}

let soma = somar(5, 3);
console.log(`Valor retornado: ${soma}`);
console.log();

// 2. FUNÇÃO COM RETURN
console.log("2. FUNÇÃO COM RETURN:");

function calcularArea(largura, altura) {
    return largura * altura;
}

function calcularPerimetro(largura, altura) {
    return 2 * (largura + altura);
}

let largura = 10;
let altura = 5;

console.log(`Retângulo: ${largura} x ${altura}`);
console.log(`Área: ${calcularArea(largura, altura)}`);
console.log(`Perímetro: ${calcularPerimetro(largura, altura)}`);
console.log();

// 3. PARÂMETROS PADRÃO
console.log("3. PARÂMETROS PADRÃO:");

function criarMensagem(nome, saudacao = "Olá") {
    return `${saudacao}, ${nome}!`;
}

console.log(criarMensagem("Ana")); // Usa valor padrão
console.log(criarMensagem("Carlos", "Oi")); // Usa valor fornecido
console.log(criarMensagem("Beatriz", "Bom dia"));
console.log();

// 4. EXPRESSÕES DE FUNÇÃO
console.log("4. EXPRESSÕES DE FUNÇÃO:");

// Função anônima atribuída a uma variável
let multiplicar = function(x, y) {
    return x * y;
};

console.log(`5 x 4 = ${multiplicar(5, 4)}`);

// Função nomeada (útil para debugging)
let dividir = function divisao(x, y) {
    if (y === 0) {
        return "Erro: Divisão por zero!";
    }
    return x / y;
};

console.log(`10 ÷ 2 = ${dividir(10, 2)}`);
console.log(`10 ÷ 0 = ${dividir(10, 0)}`);
console.log();

// 5. ARROW FUNCTIONS (FUNÇÕES SETA)
console.log("5. ARROW FUNCTIONS:");

// Sintaxe básica
let quadrado = (num) => {
    return num * num;
};

// Sintaxe simplificada (uma linha)
let cubo = num => num * num * num;

// Múltiplos parâmetros
let somar2 = (a, b) => a + b;

// Sem parâmetros
let obterDataAtual = () => new Date().toLocaleDateString();

console.log(`Quadrado de 6: ${quadrado(6)}`);
console.log(`Cubo de 4: ${cubo(4)}`);
console.log(`Soma 7 + 3: ${somar2(7, 3)}`);
console.log(`Data atual: ${obterDataAtual()}`);
console.log();

// 6. ESCOPO DE VARIÁVEIS
console.log("6. ESCOPO DE VARIÁVEIS:");

// Variável global
let variavelGlobal = "Eu sou global";

function exemploEscopo() {
    // Variável local
    let variavelLocal = "Eu sou local";
    
    console.log("Dentro da função:");
    console.log("- Variável global:", variavelGlobal);
    console.log("- Variável local:", variavelLocal);
    
    // Modificando variável global
    variavelGlobal = "Global modificada";
}

console.log("Antes da função:");
console.log("- Variável global:", variavelGlobal);

exemploEscopo();

console.log("Depois da função:");
console.log("- Variável global:", variavelGlobal);
// console.log("- Variável local:", variavelLocal); // Erro! Não existe aqui
console.log();

// 7. ESCOPO DE BLOCO
console.log("7. ESCOPO DE BLOCO:");

function exemploEscopoBloco() {
    let x = 1;
    
    if (true) {
        let x = 2; // Variável diferente (escopo de bloco)
        console.log("Dentro do if, x =", x);
    }
    
    console.log("Fora do if, x =", x);
    
    for (let i = 0; i < 3; i++) {
        let y = i * 2;
        console.log(`Loop ${i}: y = ${y}`);
    }
    
    // console.log(i); // Erro! i não existe aqui
    // console.log(y); // Erro! y não existe aqui
}

exemploEscopoBloco();
console.log();

// 8. HOISTING (ELEVAÇÃO)
console.log("8. HOISTING:");

// Funções declaradas são "elevadas"
console.log("Chamando função antes da declaração:");
funcaoElevada(); // Funciona!

function funcaoElevada() {
    console.log("Esta função foi elevada!");
}

// Variáveis var são elevadas, mas não inicializadas
console.log("Variável var antes da declaração:", varElevada); // undefined
var varElevada = "Agora tenho valor";
console.log("Variável var depois da atribuição:", varElevada);

// let e const NÃO são elevadas da mesma forma
// console.log(letNaoElevada); // Erro!
let letNaoElevada = "Valor de let";
console.log();

// 9. FUNÇÕES COMO PARÂMETROS
console.log("9. FUNÇÕES COMO PARÂMETROS:");

function executarOperacao(a, b, operacao) {
    return operacao(a, b);
}

function adicionar(x, y) {
    return x + y;
}

function subtrair(x, y) {
    return x - y;
}

console.log("Usando função como parâmetro:");
console.log(`10 + 5 = ${executarOperacao(10, 5, adicionar)}`);
console.log(`10 - 5 = ${executarOperacao(10, 5, subtrair)}`);

// Com arrow function
console.log(`10 * 5 = ${executarOperacao(10, 5, (x, y) => x * y)}`);
console.log();

// 10. CLOSURES (FECHAMENTOS)
console.log("10. CLOSURES:");

function criarContador() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

let contador1 = criarContador();
let contador2 = criarContador();

console.log("Contador 1:");
console.log(contador1()); // 1
console.log(contador1()); // 2
console.log(contador1()); // 3

console.log("Contador 2:");
console.log(contador2()); // 1
console.log(contador2()); // 2
console.log();

// 11. RECURSÃO
console.log("11. RECURSÃO:");

function fatorial(n) {
    if (n <= 1) {
        return 1;
    }
    return n * fatorial(n - 1);
}

function fibonacci(n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log("Fatoriais:");
for (let i = 1; i <= 5; i++) {
    console.log(`${i}! = ${fatorial(i)}`);
}

console.log("\nSequência de Fibonacci:");
for (let i = 0; i < 8; i++) {
    console.log(`F(${i}) = ${fibonacci(i)}`);
}
console.log();

// 12. EXEMPLO PRÁTICO - CALCULADORA
console.log("12. EXEMPLO PRÁTICO - CALCULADORA:");

const calculadora = {
    somar: (a, b) => a + b,
    subtrair: (a, b) => a - b,
    multiplicar: (a, b) => a * b,
    dividir: (a, b) => b !== 0 ? a / b : "Erro: Divisão por zero",
    
    calcular: function(operacao, a, b) {
        switch(operacao) {
            case '+':
                return this.somar(a, b);
            case '-':
                return this.subtrair(a, b);
            case '*':
                return this.multiplicar(a, b);
            case '/':
                return this.dividir(a, b);
            default:
                return "Operação inválida";
        }
    }
};

console.log("Testando calculadora:");
console.log(`15 + 7 = ${calculadora.calcular('+', 15, 7)}`);
console.log(`15 - 7 = ${calculadora.calcular('-', 15, 7)}`);
console.log(`15 * 7 = ${calculadora.calcular('*', 15, 7)}`);
console.log(`15 / 7 = ${calculadora.calcular('/', 15, 7)}`);
console.log();

// 13. VALIDAÇÃO COM FUNÇÕES
console.log("13. VALIDAÇÃO COM FUNÇÕES:");

function validarEmail(email) {
    return email.includes('@') && email.includes('.');
}

function validarSenha(senha) {
    return senha.length >= 8;
}

function validarIdade(idade) {
    return idade >= 0 && idade <= 120;
}

function validarUsuario(usuario) {
    let erros = [];
    
    if (!validarEmail(usuario.email)) {
        erros.push("Email inválido");
    }
    
    if (!validarSenha(usuario.senha)) {
        erros.push("Senha deve ter pelo menos 8 caracteres");
    }
    
    if (!validarIdade(usuario.idade)) {
        erros.push("Idade deve estar entre 0 e 120 anos");
    }
    
    return {
        valido: erros.length === 0,
        erros: erros
    };
}

let usuario1 = {
    email: "joao@email.com",
    senha: "senhaSegura123",
    idade: 25
};

let usuario2 = {
    email: "email-invalido",
    senha: "123",
    idade: 150
};

console.log("Validando usuário 1:");
let resultado1 = validarUsuario(usuario1);
console.log("Válido:", resultado1.valido);
if (!resultado1.valido) {
    console.log("Erros:", resultado1.erros);
}

console.log("\nValidando usuário 2:");
let resultado2 = validarUsuario(usuario2);
console.log("Válido:", resultado2.valido);
if (!resultado2.valido) {
    console.log("Erros:", resultado2.erros);
}
console.log();

console.log("=== FIM DO EXEMPLO ===");
console.log("Próximo arquivo: 05-arrays-objetos.js");