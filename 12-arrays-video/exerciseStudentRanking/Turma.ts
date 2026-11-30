// Projeto 3 do vídeo: ranking de alunos (capítulo 00:49:07).
//
// É o projeto mais completo: junta TUDO o que vimos.
//   - classe e objetos (aulas C2/C3)
//   - matriz de objetos Aluno[] (aula de matrizes, "caminho B")
//   - if-else (D1), for...of e while (E1)
//   - acumulador, contador, busca e "construir matriz nova" (aula de matrizes)
//
// O vídeo ordena com o método pronto sort((a, b) => b.media - a.media).
// Ordenação ainda não foi ensinada, então fazemos a nossa: a cada volta,
// procuramos o MELHOR aluno que ainda não entrou no ranking e colocamos
// ele no fim do ranking. Isso tem nome: "ordenação por seleção".

import Aluno from "./Aluno";

export default class Turma {
  private alunos: Aluno[];
  static readonly MAXIMO: number = 10;   // igual ao Jardim de Infância

  constructor() {
    this.alunos = [];
  }

  // Devolve false se a turma estiver cheia, para quem chamou saber.
  public adicionar(aluno: Aluno): boolean {
    if (this.alunos.length >= Turma.MAXIMO)
      return false;

    this.alunos.push(aluno);
    return true;
  }

  public getQuantidade(): number {
    return this.alunos.length;
  }

  // Acumulador (o "reduce" do vídeo).
  public mediaDaTurma(): number {
    if (this.alunos.length == 0)
      return 0;   // evita dividir por zero

    let soma: number = 0;
    for (let aluno of this.alunos)
      soma += aluno.getMedia();

    return soma / this.alunos.length;
  }

  // Construir matriz nova com quem passa no if (o "filter" do vídeo).
  public aprovados(): Aluno[] {
    let lista: Aluno[] = [];

    for (let aluno of this.alunos)
      if (aluno.isAprovado())
        lista.push(aluno);

    return lista;
  }

  // Contador.
  public quantidadeDeReprovados(): number {
    let contador: number = 0;

    for (let aluno of this.alunos)
      if (!aluno.isAprovado())
        contador++;

    return contador;
  }

  // Busca: devolve a média do aluno com esse nome, ou -1 se não achar.
  // Repare no return -1 FORA do laço (seção 5.3 da aula de matrizes).
  public mediaDe(nome: string): number {
    for (let aluno of this.alunos)
      if (aluno.getNome() == nome)
        return aluno.getMedia();   // achou: não precisa olhar o resto

    return -1;                     // percorreu tudo e não achou
  }

  // ---------------------------------------------------------------
  // O ranking (ordenação por seleção), passo a passo:
  //
  // 1. "restantes" começa como uma CÓPIA da turma. Por que cópia? Porque
  //    vamos tirar alunos dela. Se usássemos this.alunos direto, a turma
  //    perderia os alunos (matriz é guardada por referência!).
  // 2. Enquanto ainda houver restantes:
  //    a. procura o de maior média entre os restantes;
  //    b. coloca ele no fim do ranking (push);
  //    c. monta uma nova "restantes" sem ele.
  // 3. Quando "restantes" fica vazia, o ranking está completo.
  //
  // Usamos while porque não sabemos "de cabeça" quantas voltas são: a
  // condição é "ainda tem gente para ordenar".
  // ---------------------------------------------------------------
  public ranking(): Aluno[] {
    let restantes: Aluno[] = [];
    for (let aluno of this.alunos)   // passo 1: a cópia
      restantes.push(aluno);

    let ordenados: Aluno[] = [];

    while (restantes.length > 0) {
      // passo 2a: busca do melhor (mesma técnica do maior() do projeto 2)
      let melhor: Aluno = new Aluno("", 0, 0);   // só para começar
      let primeiro: boolean = true;

      for (let aluno of restantes)
        if (primeiro || aluno.getMedia() > melhor.getMedia()) {
          melhor = aluno;
          primeiro = false;
        }

      // passo 2b
      ordenados.push(melhor);

      // passo 2c: copia todos menos o melhor. Comparamos o OBJETO
      // (aluno == melhor), não o nome, porque podem existir dois alunos
      // com o mesmo nome. "jaTirei" garante que só um sai por volta.
      let novaRestantes: Aluno[] = [];
      let jaTirei: boolean = false;

      for (let aluno of restantes)
        if (aluno == melhor && !jaTirei)
          jaTirei = true;
        else
          novaRestantes.push(aluno);

      restantes = novaRestantes;   // na próxima volta, um a menos
    }

    return ordenados;
  }

  // Listagem numerada do ranking, com medalha para o pódio (switch-case).
  public listagemDoRanking(): string {
    let texto: string = "";
    let posicao: number = 1;

    for (let aluno of this.ranking()) {
      let medalha: string;
      switch (posicao) {
        case 1: medalha = " (ouro)"; break;
        case 2: medalha = " (prata)"; break;
        case 3: medalha = " (bronze)"; break;
        default: medalha = "";
      }

      texto += `${posicao}º ${aluno.getNome()}: média ` +
        `${aluno.getMedia().toFixed(1)}, ${aluno.getSituacao()}${medalha}\n`;
      posicao++;
    }

    return texto;
  }

  // O melhor é o primeiro do ranking. Para não usar índice, o laço
  // devolve logo na primeira volta. Turma vazia devolve "".
  public melhorAluno(): string {
    for (let aluno of this.ranking())
      return aluno.getNome();

    return "";
  }
}
