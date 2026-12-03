export default class MatrizAleatoria {
  private matriz: number[][];
  private linhas: number;
  private colunas: number;

  // Exercícios 1 e 2: Construtor e preenchimento aleatório (0 a 99)
  constructor(l: number, c: number) {
    this.linhas = l;
    this.colunas = c;
    this.matriz = [];

    for (let i = 0; i < l; i++) {
      this.matriz[i] = [];
      for (let j = 0; j < c; j++) {
        this.matriz[i][j] = Math.floor(Math.random() * 100);
      }
    }
  }

  // Método auxiliar para obter a matriz interna (útil para operações entre objetos)
  public getMatriz(): number[][] {
    return this.matriz;
  }

  // Exercício 3: Representação em texto da matriz
  public toString(): string {
    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        // padStart(2, '0') alinha números de 1 dígito para melhor visualização
        resultado += this.matriz[i][j].toString().padStart(2, "0") + "\t";
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Exercício 4: Altera cada elemento para (linha + coluna)
  public somaLinhaColuna(): void {
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        this.matriz[i][j] = i + j;
      }
    }
  }

  // Exercícios 5 e 15: Sobrecarga de multiplicaPor (por escalar ou por outra matriz)
  public multiplicaPor(n: number): void;
  public multiplicaPor(N: number[][]): number[][];
  public multiplicaPor(param: number | number[][]): void | number[][] {
    // Caso 1 (Exercício 5): Multiplicação por escalar (altera a própria matriz)
    if (typeof param === "number") {
      for (let i = 0; i < this.linhas; i++) {
        for (let j = 0; j < this.colunas; j++) {
          this.matriz[i][j] *= param;
        }
      }
      return;
    }

    // Caso 2 (Exercício 15): Multiplicação matricial M * N (retorna nova matriz)
    const linhasN = param.length;
    const colunasN = param[0]?.length || 0;

    if (this.colunas !== linhasN) {
      throw new Error(
        `Multiplicação impossível: colunas de M (${this.colunas}) diferem das linhas de N (${linhasN}).`
      );
    }

    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < colunasN; j++) {
        let soma = 0;
        for (let k = 0; k < this.colunas; k++) {
          soma += this.matriz[i][k] * param[k][j];
        }
        resultado[i][j] = soma;
      }
    }
    return resultado;
  }

  // Exercício 6: Soma M + N
  public somaCom(N: number[][]): number[][] {
    if (this.linhas !== N.length || this.colunas !== N[0]?.length) {
      throw new Error("As matrizes devem ter a mesma ordem para serem somadas.");
    }

    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < this.colunas; j++) {
        resultado[i][j] = this.matriz[i][j] + N[i][j];
      }
    }
    return resultado;
  }

  // Exercício 7: Matriz binária (0 para pares, 1 para ímpares)
  public binaria(): number[][] {
    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < this.colunas; j++) {
        resultado[i][j] = this.matriz[i][j] % 2 === 0 ? 0 : 1;
      }
    }
    return resultado;
  }

  // Exercício 8: Diagonal principal (evitando laço duplo desnecessário O(n²))
  public diagonalPrincipal(): number[] {
    if (this.linhas !== this.colunas) {
      throw new Error("A matriz precisa ser quadrada para ter diagonal principal.");
    }

    const diagonal: number[] = [];
    for (let i = 0; i < this.linhas; i++) {
      diagonal.push(this.matriz[i][i]);
    }
    return diagonal;
  }

  // Exercício 9: Diagonal secundária (O(n))
  public diagonalSecundaria(): number[] {
    if (this.linhas !== this.colunas) {
      throw new Error("A matriz precisa ser quadrada para ter diagonal secundária.");
    }

    const diagonal: number[] = [];
    for (let i = 0; i < this.linhas; i++) {
      diagonal.push(this.matriz[i][this.colunas - 1 - i]);
    }
    return diagonal;
  }

  // Exercício 10: Triângulo superior da diagonal principal (j > i)
  public trianguloSuperiorPrincipal(): string {
    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        if (j > i) {
          resultado += this.matriz[i][j].toString().padStart(2, "0") + "\t";
        } else {
          resultado += "--\t";
        }
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Exercício 11: Triângulo inferior da diagonal principal (i > j)
  public trianguloInferiorPrincipal(): string {
    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        if (i > j) {
          resultado += this.matriz[i][j].toString().padStart(2, "0") + "\t";
        } else {
          resultado += "--\t";
        }
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Exercício 12: Triângulo superior da diagonal secundária (i + j < ordem - 1)
  public trianguloSuperiorSecundaria(): string {
    if (this.linhas !== this.colunas) {
      throw new Error("A matriz precisa ser quadrada.");
    }

    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        if (i + j < this.linhas - 1) {
          resultado += this.matriz[i][j].toString().padStart(2, "0") + "\t";
        } else {
          resultado += "--\t";
        }
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Exercício 13: Triângulo inferior da diagonal secundária (i + j > ordem - 1)
  public trianguloInferiorSecundaria(): string {
    if (this.linhas !== this.colunas) {
      throw new Error("A matriz precisa ser quadrada.");
    }

    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        if (i + j > this.linhas - 1) {
          resultado += this.matriz[i][j].toString().padStart(2, "0") + "\t";
        } else {
          resultado += "--\t";
        }
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Exercício 14: Matriz transposta (M^T)
  public transposta(): number[][] {
    const resultado: number[][] = [];
    for (let j = 0; j < this.colunas; j++) {
      resultado[j] = [];
      for (let i = 0; i < this.linhas; i++) {
        resultado[j][i] = this.matriz[i][j];
      }
    }
    return resultado;
  }
}