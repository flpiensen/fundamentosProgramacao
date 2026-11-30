// Projeto 2 do vídeo: map, filter e reduce.
//
// No vídeo, esses três aparecem como métodos prontos que recebem uma
// "função flecha" (arrow function), por exemplo: precos.map(p => p * 0.9).
// Funções flecha e funções passadas como parâmetro AINDA NÃO foram
// ensinadas. Mas a ideia de cada um é exatamente um dos padrões da aula
// de matrizes, feito com for:
//
//   map    -> "construir uma matriz nova" transformando cada valor
//   filter -> "construir uma matriz nova" só com quem passa no if
//   reduce -> "acumulador": junta tudo num valor só
//
// Então dá para ir muito longe só com classe + for + if.

export default class Precos {
  private valores: number[];

  constructor(valores: number[]) {
    this.valores = valores;
  }

  public getValores(): number[] {
    return this.valores;
  }

  // ---------------------------------------------------------------
  // "map": devolve uma matriz NOVA, do mesmo tamanho, com cada preço
  // transformado. A original não muda (o verbo é "retornar", não
  // "alterar", como o professor cobra na lista bidimensional).
  // ---------------------------------------------------------------
  public comDesconto(percentual: number): number[] {
    let resultado: number[] = [];

    for (let preco of this.valores)
      resultado.push(preco - preco * percentual / 100);

    return resultado;
  }

  // ---------------------------------------------------------------
  // "filter": devolve uma matriz NOVA só com quem passa na condição.
  // O tamanho pode diminuir (ou ficar [] se ninguém passar).
  // ---------------------------------------------------------------
  public acimaDe(limite: number): number[] {
    let resultado: number[] = [];

    for (let preco of this.valores)
      if (preco > limite)
        resultado.push(preco);

    return resultado;
  }

  // ---------------------------------------------------------------
  // "reduce": junta todos os valores num só. Aqui, a soma.
  // O acumulador começa no valor neutro da soma: 0.
  // ---------------------------------------------------------------
  public total(): number {
    let soma: number = 0;

    for (let preco of this.valores)
      soma += preco;

    return soma;
  }

  // Outro "reduce": o maior valor. O acumulador precisa começar no
  // PRIMEIRO elemento (e não em 0), porque se todos fossem negativos o 0
  // ganharia sem estar na lista. A variável booleana "primeiro" marca a
  // primeira volta do laço: nela, o maior é simplesmente aquele preço.
  public maior(): number {
    if (this.valores.length == 0)
      return 0;   // valor de erro: lista vazia

    let maior: number = 0;
    let primeiro: boolean = true;

    for (let preco of this.valores)
      if (primeiro || preco > maior) {
        maior = preco;
        primeiro = false;
      }

    return maior;
  }

  // Combinação dos três, igual ao vídeo encadeando .filter().map().reduce():
  // "quanto eu pago pelos itens acima de X, já com desconto?"
  // Repare que é só usar um método dentro do outro.
  public totalComDescontoAcimaDe(limite: number, percentual: number): number {
    let caros: Precos = new Precos(this.acimaDe(limite));   // filter
    let descontados: Precos = new Precos(caros.comDesconto(percentual));   // map
    return descontados.total();   // reduce
  }
}
