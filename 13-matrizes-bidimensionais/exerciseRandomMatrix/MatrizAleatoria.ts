export default class MatrizAleatoria {
  private m: number[][];
  private linhas: number;
  private colunas: number;

  // Exercícios 1 e 2
  public constructor(l: number, c: number) {
    this.linhas = l;
    this.colunas = c;
    this.m = [];

    for (let i = 0; i < this.linhas; i++) {
      let linha: number[] = [];

      for (let j = 0; j < this.colunas; j++)
        linha[j] = Math.floor(Math.random() * 100);   // 0 a 99

      this.m[i] = linha;
    }
  }

  public getMatriz(): number[][] {
    return this.m;
  }

  public getLinhas(): number {
    return this.linhas;
  }

  public getColunas(): number {
    return this.colunas;
  }

  public isQuadrada(): boolean {
    return this.linhas == this.colunas;
  }

  // Exercício 3
  public toString(): string {
    let aux: string = "";

    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++)
        aux += this.m[i]![j] + "\t";

      aux += "\n";
    }

    return aux;
  }

  // Exercício 4
  public somaLinhaColuna(): void {
    for (let i = 0; i < this.linhas; i++)
      for (let j = 0; j < this.colunas; j++)
        this.m[i]![j] = i + j;
  }

  // Exercício 5
  public multiplicaPor(n: number): void {
    for (let i = 0; i < this.linhas; i++)
      for (let j = 0; j < this.colunas; j++)
        this.m[i]![j] = this.m[i]![j]! * n;
  }

  // Exercício 6
  public somaCom(n: MatrizAleatoria): number[][] {
    if (this.linhas != n.getLinhas() || this.colunas != n.getColunas())
      return [];   // Matriz vazia como indicativo de erro

    let outra: number[][] = n.getMatriz();
    let soma: number[][] = [];

    for (let i = 0; i < this.linhas; i++) {
      let linha: number[] = [];

      for (let j = 0; j < this.colunas; j++)
        linha[j] = this.m[i]![j]! + outra[i]![j]!;

      soma[i] = linha;
    }

    return soma;
  }

  // Exercício 7
  public binaria(): number[][] {
    let binaria: number[][] = [];

    for (let i = 0; i < this.linhas; i++) {
      let linha: number[] = [];

      for (let j = 0; j < this.colunas; j++)
        if (this.m[i]![j]! % 2 == 0)
          linha[j] = 0;
        else
          linha[j] = 1;

      binaria[i] = linha;
    }

    return binaria;
  }

  // Exercício 8
  public diagonalPrincipal(): number[] {
    let diagonal: number[] = [];

    if (!this.isQuadrada())
      return diagonal;   // Matriz vazia como indicativo de erro

    for (let i = 0; i < this.linhas; i++)
      diagonal.push(this.m[i]![i]!);
      // Um laço só: na diagonal principal, linha e coluna são iguais.

    return diagonal;
  }

  // Exercício 9
  public diagonalSecundaria(): number[] {
    let diagonal: number[] = [];

    if (!this.isQuadrada())
      return diagonal;

    for (let i = 0; i < this.linhas; i++)
      diagonal.push(this.m[i]![this.colunas - 1 - i]!);

    return diagonal;
  }

  // Exercício 10
  public trianguloSuperiorPrincipal(): string {
    let aux: string = "";

    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++)
        if (j > i)
          aux += this.m[i]![j] + "\t";
        else
          aux += "\t";

      aux += "\n";
    }

    return aux;
  }

  // Exercício 11
  public trianguloInferiorPrincipal(): string {
    let aux: string = "";

    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++)
        if (j < i)
          aux += this.m[i]![j] + "\t";
        else
          aux += "\t";

      aux += "\n";
    }

    return aux;
  }

  // Exercício 12
  public trianguloSuperiorSecundaria(): string {
    let aux: string = "";

    if (!this.isQuadrada())
      return aux;

    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++)
        if (i + j < this.linhas - 1)
          aux += this.m[i]![j] + "\t";
        else
          aux += "\t";

      aux += "\n";
    }

    return aux;
  }

  // Exercício 13
  public trianguloInferiorSecundaria(): string {
    let aux: string = "";

    if (!this.isQuadrada())
      return aux;

    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++)
        if (i + j > this.linhas - 1)
          aux += this.m[i]![j] + "\t";
        else
          aux += "\t";

      aux += "\n";
    }

    return aux;
  }

  // Exercício 14
  public transposta(): number[][] {
    let transposta: number[][] = [];

    for (let j = 0; j < this.colunas; j++) {
      let linha: number[] = [];

      for (let i = 0; i < this.linhas; i++)
        linha[i] = this.m[i]![j]!;

      transposta[j] = linha;
    }

    return transposta;
  }

  // Exercício 15
  // Não dá para ter dois métodos multiplicaPor() com o mesmo nome em TypeScript,
  // como em Java. Por isso, este ganhou outro nome.
  public multiplicaPorMatriz(n: MatrizAleatoria): number[][] {
    if (this.colunas != n.getLinhas())
      return [];   // M * N só existe se colunas de M == linhas de N

    let outra: number[][] = n.getMatriz();
    let produto: number[][] = [];

    for (let i = 0; i < this.linhas; i++) {
      let linha: number[] = [];

      for (let j = 0; j < n.getColunas(); j++) {
        let soma: number = 0;

        for (let k = 0; k < this.colunas; k++)
          soma += this.m[i]![k]! * outra[k]![j]!;

        linha[j] = soma;
      }

      produto[i] = linha;
    }

    return produto;
  }
}
