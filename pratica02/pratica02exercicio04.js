// Solicita o nome do usuário via prompt
let nome = prompt("Qual é o seu nome?");

// Monta a saudação
let saudacao = "Olá, " + nome + "!";

// Exibe a saudação no elemento <h1>
document.getElementById("saudacao").textContent = saudacao;