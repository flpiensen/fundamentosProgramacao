export default class Turma {
    private alunos: string[];
    private TAM: number;

    public constructor() {
        this.alunos = [];
        this.TAM = 10;
    }

    public adicionar(nome: string): boolean {
        if (this.alunos.length >= this.TAM)
            return false;

        this.alunos.push(nome);
        return true;
    }

    public getNome(nome: string): number {
        for (let i = 0; i < this.alunos.length; i++) {
            if (this.alunos[i] == nome)
                return i++;
        }
        return -1;
    }

    public listagem(): string {
        let texto: string = "";
        
        for (let i = 0; i < this.alunos.length; i++)
            texto += (i + 1) + ". " + this.alunos[i] + "\n";
        return texto;
    }
}