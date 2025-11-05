var presentes = [];
var nome = prompt("Digite o nome do aluno (ou Enter para terminar):");

while (nome !== "") {
  presentes.push(nome);
  nome = prompt("Digite o nome do próximo aluno (ou Enter para terminar):");
}

console.log("Alunos presentes:");
console.log(presentes);

var presentes = [];
var nome;

do {
  nome = prompt("Digite o nome do aluno (ou Enter para terminar):");
  if (nome !== "") {
    presentes.push(nome);
  }
} while (nome !== "");

console.log("Alunos presentes:");
console.log(presentes);
