export default class MatrizDeInteiros {
    private m: number[] = [];
    private readonly TAM: number = 15;


    public constructor() {
        this.m = [];

        for (let i = 0; i < this.TAM; i++) {
            this.m[i] = Math.ceil(Math.random() * 100);
        }
    }

    public toString(): string {
        return this.m.toString();
    }

    public somaDosElementos(): number {
        let soma: number = 0;

        for (let i = 0; i < this.TAM; i++) {
          soma += this.m[i]!;
        }

        return soma;
    }

}