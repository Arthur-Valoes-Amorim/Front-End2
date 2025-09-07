const prompt = require("prompt-sync")(); // biblioteca para ler entrada no Node

// Entrada de dados
const aulas = parseInt(prompt("Número de aulas do semestre: "));
const faltas = parseInt(prompt("Número de faltas do aluno: "));
const p1 = parseFloat(prompt("Primeira nota (P1): "));
const p2 = parseFloat(prompt("Segunda nota (P2): "));

// Cálculo da frequência
const percentualFrequencia = ((aulas - faltas) / aulas) * 100;

// Cálculo da média
let media = (p1 + p2) / 2;
let situacao = "";

// Verifica frequência primeiro
if (percentualFrequencia < 75) {
  situacao = "Reprovado por falta";
} else {
  // Verifica notas
  if (media >= 7) {
    situacao = "Aprovado";
  } else if (media >= 5 && media < 7) {
    const rec = parseFloat(prompt("Nota da recuperação: "));
    media = (media + rec) / 2;
    if (media >= 5) {
      situacao = "Aprovado após recuperação";
    } else {
      situacao = "Reprovado após recuperação";
    }
  } else {
    situacao = "Reprovado por nota";
  }
}

// Saída final
console.log("\n--- Resultado Final ---");
console.log("Número de aulas do semestre:", aulas);
console.log("Número de faltas do aluno:", faltas);
console.log("Percentual de presença do aluno:", percentualFrequencia.toFixed(2) + "%");
console.log("Primeira nota (P1):", p1);
console.log("Segunda nota (P2):", p2);
if (media >= 5 && media < 7) {
  console.log("Nota complementar (recuperação):", rec);
}
console.log("Situação final do aluno:", situacao);
