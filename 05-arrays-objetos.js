// ===================================
// 05 - ARRAYS E OBJETOS BÁSICOS
// ===================================
// Execute com: node 05-arrays-objetos.js

console.log("=== ARRAYS E OBJETOS BÁSICOS ===\n");

// 1. CRIANDO ARRAYS
console.log("1. CRIANDO ARRAYS:");

// Diferentes formas de criar arrays
let frutas = ["maçã", "banana", "laranja"];
let numeros = [1, 2, 3, 4, 5];
let misto = ["texto", 42, true, null];
let vazio = [];

console.log("Array de frutas:", frutas);
console.log("Array de números:", numeros);
console.log("Array misto:", misto);
console.log("Array vazio:", vazio);
console.log();

// 2. ACESSANDO ELEMENTOS DO ARRAY
console.log("2. ACESSANDO ELEMENTOS DO ARRAY:");

console.log("Primeira fruta (índice 0):", frutas[0]);
console.log("Segunda fruta (índice 1):", frutas[1]);
console.log("Última fruta:", frutas[frutas.length - 1]);
console.log("Tamanho do array:", frutas.length);
console.log();

// 3. MODIFICANDO ARRAYS
console.log("3. MODIFICANDO ARRAYS:");

let cores = ["azul", "verde", "amarelo"];
console.log("Array original:", cores);

// Modificando um elemento
cores[1] = "vermelho";
console.log("Após modificar índice 1:", cores);

// Adicionando no final
cores.push("roxo");
console.log("Após push('roxo'):", cores);

// Adicionando no início
cores.unshift("preto");
console.log("Após unshift('preto'):", cores);

// Removendo do final
let ultimaCor = cores.pop();
console.log("Removido do final:", ultimaCor);
console.log("Array após pop():", cores);

// Removendo do início
let primeiraCor = cores.shift();
console.log("Removido do início:", primeiraCor);
console.log("Array após shift():", cores);
console.log();

// 4. MÉTODOS ÚTEIS DE ARRAYS
console.log("4. MÉTODOS ÚTEIS DE ARRAYS:");

let animais = ["gato", "cachorro", "pássaro", "peixe"];
console.log("Array de animais:", animais);

// indexOf - encontra a posição de um elemento
console.log("Posição de 'pássaro':", animais.indexOf("pássaro"));
console.log("Posição de 'cobra':", animais.indexOf("cobra")); // -1 se não encontrar

// includes - verifica se contém um elemento
console.log("Contém 'gato'?", animais.includes("gato"));
console.log("Contém 'cobra'?", animais.includes("cobra"));

// join - transforma array em string
console.log("Animais separados por vírgula:", animais.join(", "));
console.log("Animais separados por ' - ':", animais.join(" - "));

// slice - cria uma cópia de parte do array
let algunsAnimais = animais.slice(1, 3);
console.log("Slice(1, 3):", algunsAnimais);
console.log("Array original não mudou:", animais);
console.log();

// 5. ITERANDO ARRAYS
console.log("5. ITERANDO ARRAYS:");

let notas = [8.5, 7.0, 9.2, 6.8, 8.0];
console.log("Notas:", notas);

// For tradicional
console.log("Com for tradicional:");
for (let i = 0; i < notas.length; i++) {
    console.log(`Nota ${i + 1}: ${notas[i]}`);
}

// For...of
console.log("\nCom for...of:");
for (let nota of notas) {
    console.log(`Nota: ${nota}`);
}

// forEach
console.log("\nCom forEach:");
notas.forEach((nota, indice) => {
    console.log(`Posição ${indice}: ${nota}`);
});
console.log();

// 6. MÉTODOS AVANÇADOS DE ARRAYS
console.log("6. MÉTODOS AVANÇADOS DE ARRAYS:");

let precos = [10.50, 25.00, 15.75, 30.00, 8.25];
console.log("Preços:", precos);

// map - transforma cada elemento
let precosComDesconto = precos.map(preco => preco * 0.9);
console.log("Preços com 10% desconto:", precosComDesconto);

// filter - filtra elementos
let precosCaros = precos.filter(preco => preco > 15);
console.log("Preços acima de R$ 15:", precosCaros);

// find - encontra o primeiro elemento que atende a condição
let precoMedio = precos.find(preco => preco > 15 && preco < 25);
console.log("Primeiro preço entre R$ 15 e R$ 25:", precoMedio);

// reduce - reduz array a um único valor
let total = precos.reduce((soma, preco) => soma + preco, 0);
console.log("Total de todos os preços:", total.toFixed(2));

// some - verifica se pelo menos um elemento atende a condição
let temPrecoAlto = precos.some(preco => preco > 25);
console.log("Tem algum preço acima de R$ 25?", temPrecoAlto);

// every - verifica se todos os elementos atendem a condição
let todosPositivos = precos.every(preco => preco > 0);
console.log("Todos os preços são positivos?", todosPositivos);
console.log();

// 7. CRIANDO OBJETOS
console.log("7. CRIANDO OBJETOS:");

// Objeto literal
let pessoa = {
    nome: "Ana Silva",
    idade: 28,
    cidade: "São Paulo",
    profissao: "Desenvolvedora"
};

console.log("Objeto pessoa:", pessoa);
console.log();

// 8. ACESSANDO PROPRIEDADES DE OBJETOS
console.log("8. ACESSANDO PROPRIEDADES DE OBJETOS:");

// Notação de ponto
console.log("Nome (notação de ponto):", pessoa.nome);
console.log("Idade:", pessoa.idade);

// Notação de colchetes
console.log("Cidade (notação de colchetes):", pessoa["cidade"]);
console.log("Profissão:", pessoa["profissao"]);

// Propriedade dinâmica
let propriedade = "nome";
console.log("Propriedade dinâmica:", pessoa[propriedade]);
console.log();

// 9. MODIFICANDO OBJETOS
console.log("9. MODIFICANDO OBJETOS:");

console.log("Objeto antes das modificações:", pessoa);

// Modificando propriedade existente
pessoa.idade = 29;
console.log("Após modificar idade:", pessoa.idade);

// Adicionando nova propriedade
pessoa.email = "ana@email.com";
console.log("Após adicionar email:", pessoa.email);

// Removendo propriedade
delete pessoa.cidade;
console.log("Objeto após remover cidade:", pessoa);
console.log();

// 10. MÉTODOS EM OBJETOS
console.log("10. MÉTODOS EM OBJETOS:");

let calculadora = {
    marca: "CasioJS",
    modelo: "Básica",
    
    somar: function(a, b) {
        return a + b;
    },
    
    subtrair: function(a, b) {
        return a - b;
    },
    
    // Método com arrow function (cuidado com 'this')
    multiplicar: (a, b) => a * b,
    
    // Método que usa 'this'
    apresentar: function() {
        return `Calculadora ${this.marca} ${this.modelo}`;
    }
};

console.log(calculadora.apresentar());
console.log("5 + 3 =", calculadora.somar(5, 3));
console.log("5 - 3 =", calculadora.subtrair(5, 3));
console.log("5 * 3 =", calculadora.multiplicar(5, 3));
console.log();

// 11. ARRAYS DE OBJETOS
console.log("11. ARRAYS DE OBJETOS:");

let estudantes = [
    { nome: "João", idade: 20, nota: 8.5 },
    { nome: "Maria", idade: 19, nota: 9.2 },
    { nome: "Pedro", idade: 21, nota: 7.8 },
    { nome: "Ana", idade: 20, nota: 9.0 }
];

console.log("Lista de estudantes:");
estudantes.forEach((estudante, indice) => {
    console.log(`${indice + 1}. ${estudante.nome} - ${estudante.idade} anos - Nota: ${estudante.nota}`);
});

// Filtrando estudantes
let estudantesAprovados = estudantes.filter(estudante => estudante.nota >= 8.0);
console.log("\nEstudantes aprovados (nota >= 8.0):");
estudantesAprovados.forEach(estudante => {
    console.log(`- ${estudante.nome}: ${estudante.nota}`);
});

// Calculando média das notas
let mediaNotas = estudantes.reduce((soma, estudante) => soma + estudante.nota, 0) / estudantes.length;
console.log(`\nMédia das notas: ${mediaNotas.toFixed(2)}`);
console.log();

// 12. OBJETOS ANINHADOS
console.log("12. OBJETOS ANINHADOS:");

let empresa = {
    nome: "TechCorp",
    endereco: {
        rua: "Rua das Flores, 123",
        cidade: "São Paulo",
        cep: "01234-567"
    },
    funcionarios: [
        { nome: "Carlos", cargo: "Gerente" },
        { nome: "Lucia", cargo: "Desenvolvedora" },
        { nome: "Roberto", cargo: "Designer" }
    ]
};

console.log("Nome da empresa:", empresa.nome);
console.log("Cidade:", empresa.endereco.cidade);
console.log("Primeiro funcionário:", empresa.funcionarios[0].nome);

console.log("\nTodos os funcionários:");
empresa.funcionarios.forEach(funcionario => {
    console.log(`- ${funcionario.nome} (${funcionario.cargo})`);
});
console.log();

// 13. DESTRUCTURING (DESESTRUTURAÇÃO)
console.log("13. DESTRUCTURING:");

// Destructuring de arrays
let [primeira, segunda, terceira] = frutas;
console.log("Primeira fruta:", primeira);
console.log("Segunda fruta:", segunda);

// Destructuring de objetos
let { nome, idade, email } = pessoa;
console.log("Nome extraído:", nome);
console.log("Idade extraída:", idade);
console.log("Email extraído:", email);

// Destructuring com renomeação
let { nome: nomeCompleto, profissao: trabalho } = pessoa;
console.log("Nome completo:", nomeCompleto);
console.log("Trabalho:", trabalho);
console.log();

// 14. SPREAD OPERATOR (...)
console.log("14. SPREAD OPERATOR:");

let numeros1 = [1, 2, 3];
let numeros2 = [4, 5, 6];

// Combinando arrays
let numerosCombinados = [...numeros1, ...numeros2];
console.log("Arrays combinados:", numerosCombinados);

// Copiando array
let copiaNumeros = [...numeros1];
console.log("Cópia do array:", copiaNumeros);

// Spread em objetos
let dadosBasicos = { nome: "João", idade: 25 };
let dadosCompletos = { ...dadosBasicos, cidade: "Rio de Janeiro", profissao: "Programador" };
console.log("Dados completos:", dadosCompletos);
console.log();

// 15. EXEMPLO PRÁTICO - SISTEMA DE BIBLIOTECA
console.log("15. EXEMPLO PRÁTICO - SISTEMA DE BIBLIOTECA:");

let biblioteca = {
    nome: "Biblioteca Central",
    livros: [
        { id: 1, titulo: "1984", autor: "George Orwell", disponivel: true },
        { id: 2, titulo: "Dom Casmurro", autor: "Machado de Assis", disponivel: false },
        { id: 3, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry", disponivel: true }
    ],
    
    listarLivros: function() {
        console.log(`\nLivros da ${this.nome}:`);
        this.livros.forEach(livro => {
            let status = livro.disponivel ? "Disponível" : "Emprestado";
            console.log(`${livro.id}. "${livro.titulo}" - ${livro.autor} [${status}]`);
        });
    },
    
    buscarLivro: function(titulo) {
        return this.livros.find(livro => 
            livro.titulo.toLowerCase().includes(titulo.toLowerCase())
        );
    },
    
    emprestarLivro: function(id) {
        let livro = this.livros.find(l => l.id === id);
        if (livro && livro.disponivel) {
            livro.disponivel = false;
            return `Livro "${livro.titulo}" emprestado com sucesso!`;
        } else if (livro) {
            return `Livro "${livro.titulo}" não está disponível.`;
        } else {
            return "Livro não encontrado.";
        }
    },
    
    devolverLivro: function(id) {
        let livro = this.livros.find(l => l.id === id);
        if (livro && !livro.disponivel) {
            livro.disponivel = true;
            return `Livro "${livro.titulo}" devolvido com sucesso!`;
        } else if (livro) {
            return `Livro "${livro.titulo}" já está disponível.`;
        } else {
            return "Livro não encontrado.";
        }
    }
};

// Testando o sistema
biblioteca.listarLivros();

console.log("\nBuscando '1984':");
let livroEncontrado = biblioteca.buscarLivro("1984");
console.log(livroEncontrado ? `Encontrado: ${livroEncontrado.titulo}` : "Não encontrado");

console.log("\nEmprestando livro ID 1:");
console.log(biblioteca.emprestarLivro(1));

console.log("\nTentando emprestar livro ID 2 (já emprestado):");
console.log(biblioteca.emprestarLivro(2));

biblioteca.listarLivros();

console.log("\nDevolvendo livro ID 1:");
console.log(biblioteca.devolverLivro(1));

biblioteca.listarLivros();
console.log();

console.log("=== FIM DO EXEMPLO ===");
console.log("Todos os arquivos básicos foram criados!");