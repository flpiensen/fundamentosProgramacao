// Projeto 3 · ranking de alunos (capítulo 00:49:07 do vídeo)
// Rode com: npx tsx 12-arrays-video/exerciseStudentRanking/index.ts
// Explicação passo a passo: ../resumo.md
import Aluno from "./Aluno";
import Turma from "./Turma";

let turma: Turma = new Turma();

turma.adicionar(new Aluno("Ana", 8.5, 9));
turma.adicionar(new Aluno("Bruno", 5, 6));
turma.adicionar(new Aluno("Carla", 10, 9.5));
turma.adicionar(new Aluno("Diego", 3, 4.5));
turma.adicionar(new Aluno("Eva", 7, 6));

console.log("RANKING DA TURMA");
console.log(turma.listagemDoRanking());

console.log(`Média da turma: ${turma.mediaDaTurma().toFixed(2)}`);
console.log(`Melhor aluno: ${turma.melhorAluno()}`);
console.log(`Reprovados: ${turma.quantidadeDeReprovados()}`);

let nomes: string = "";
for (let aluno of turma.aprovados())
  nomes += aluno.getNome() + " ";
console.log(`Aprovados: ${nomes}`);

console.log(`Média da Eva: ${turma.mediaDe("Eva")}`);
console.log(`Média do Zé (não existe): ${turma.mediaDe("Zé")}`);

// Testando o limite de 10 alunos
for (let i = 1; i <= 6; i++)
  if (!turma.adicionar(new Aluno(`Extra ${i}`, 6, 6)))
    console.log(`Turma cheia: Extra ${i} não entrou.`);
console.log(`Total na turma: ${turma.getQuantidade()}`);
