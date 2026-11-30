// Projeto 1 do vídeo: push, unshift, pop, shift e length.
//
// Ideia: o vídeo usa os métodos prontos do array. Aqui a gente faz o mesmo
// trabalho "na mão", só com o que o professor já ensinou:
//   - matriz unidimensional como atributo (aula de matrizes)
//   - push e length (o professor usa os dois na resolução de getDivisores)
//   - for clássico e for...of (aula E1)
//   - if-else (aula D1)
// Assim você entende o que os métodos prontos fazem por dentro.

export default class ListaDeCompras {
  private itens: string[];

  constructor() {
    // O objeto "nasce" com a lista vazia. Sem isso, o primeiro push quebraria.
    this.itens = [];
  }

  // ---------------------------------------------------------------
  // length: quantos itens existem
  // ---------------------------------------------------------------
  public getQuantidade(): number {
    return this.itens.length;
  }

  // ---------------------------------------------------------------
  // push: coloca no FIM (o professor já usa push, então é da matéria)
  // ---------------------------------------------------------------
  public adicionarNoFim(item: string): void {
    this.itens.push(item);
  }

  // ---------------------------------------------------------------
  // unshift: coloca no INÍCIO (feito na mão)
  //
  // Por que não dá para só "pôr no índice 0"? Porque o índice 0 já está
  // ocupado. Então criamos uma matriz nova: primeiro o item novo, depois
  // copiamos todos os antigos na mesma ordem.
  // ---------------------------------------------------------------
  public adicionarNoInicio(item: string): void {
    let nova: string[] = [item];   // o novo já entra na posição 0

    for (let antigo of this.itens) // for...of: só precisamos do valor
      nova.push(antigo);

    this.itens = nova;             // o atributo passa a apontar para a nova
  }

  // ---------------------------------------------------------------
  // pop: tira do FIM e devolve o item tirado (feito na mão)
  //
  // Copiamos todos MENOS o último. Usamos for...of com um contador de
  // posição (padrão "contador" da aula de repetição): quando o contador
  // chega no tamanho da lista, estamos no último item, que é o que sai.
  // Lista vazia devolve "" como valor de erro, no mesmo espírito do
  // professor quando ele devolve [] para indicar erro.
  //
  // Por que for...of e não this.itens[i]? Porque o tsconfig do repositório
  // liga "noUncheckedIndexedAccess": ler this.itens[i] tem tipo
  // "string | undefined" (o índice pode não existir), e o push numa
  // string[] reclamaria. O for...of entrega sempre uma string de verdade.
  // ---------------------------------------------------------------
  public removerDoFim(): string {
    if (this.itens.length == 0)
      return "";   // nada para remover: trata o caso especial primeiro

    let removido: string = "";
    let nova: string[] = [];
    let posicao: number = 0;

    for (let item of this.itens) {
      posicao++;                          // 1, 2, 3... (contagem humana)
      if (posicao < this.itens.length)
        nova.push(item);                  // não é o último: fica
      else
        removido = item;                  // é o último: sai
    }

    this.itens = nova;
    return removido;
  }

  // ---------------------------------------------------------------
  // shift: tira do INÍCIO e devolve o item tirado (feito na mão)
  //
  // Mesma ideia, mas agora quem sai é a posição 1 (o índice 0).
  // Repare que TODOS os outros itens mudam de índice (o que estava no 1
  // vai para o 0, e assim por diante). Por isso shift e unshift dão mais
  // trabalho para o computador do que push e pop.
  // ---------------------------------------------------------------
  public removerDoInicio(): string {
    if (this.itens.length == 0)
      return "";

    let removido: string = "";
    let nova: string[] = [];
    let posicao: number = 0;

    for (let item of this.itens) {
      posicao++;
      if (posicao == 1)
        removido = item;                  // o primeiro sai
      else
        nova.push(item);                  // os outros ficam
    }

    this.itens = nova;
    return removido;
  }

  // ---------------------------------------------------------------
  // Listagem numerada (mesmo padrão do Jardim de Infância, lista 2)
  // Contador próprio para numerar, pelo mesmo motivo do noUncheckedIndexedAccess.
  // ---------------------------------------------------------------
  public listagem(): string {
    if (this.itens.length == 0)
      return "(lista vazia)";

    let texto: string = "";   // acumulador de texto: começa neutro

    let numero: number = 1;   // contagem humana começa em 1

    for (let item of this.itens) {
      texto += `${numero}. ${item}\n`;
      numero++;
    }

    return texto;
  }
}
