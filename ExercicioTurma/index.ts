import Turma from "./Turma";

// 1. Cria a turma. O constructor não recebe parâmetro: ela nasce vazia.
const turma = new Turma();

// 2. Adiciona alunos. adicionar devolve true se coube e false se a turma estava cheia (TAM = 10).
console.log(turma.adicionar("Ana"));   // true
console.log(turma.adicionar("Bruno")); // true
console.log(turma.adicionar("Carla")); // true

// 3. Mostra a lista numerada. listagem() devolve uma string, então preciso do console.log.
console.log(turma.listagem());
// 1. Ana
// 2. Bruno
// 3. Carla

// 4. Busca por nome. Devolve a posição (índice) ou -1 se não achar.
console.log(turma.getNome("Bruno")); // 1
console.log(turma.getNome("Zeca"));  // -1

// 5. Testa o limite: tenta adicionar além dos 10 lugares.
for (let i = 4; i <= 11; i++) {
    console.log(turma.adicionar("Aluno " + i)); // true até o 10º, depois false
}