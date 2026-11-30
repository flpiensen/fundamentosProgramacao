// No vídeo, o aluno é descrito por uma "interface" (só o formato dos dados).
// Interface AINDA NÃO foi ensinada. O que o professor ensinou é CLASSE, que
// faz tudo o que a interface fazia ali (descrever nome e notas) e ainda
// guarda comportamento: o próprio aluno sabe calcular a média dele.

export default class Aluno {
  private nome: string;
  private nota1: number;
  private nota2: number;

  constructor(nome: string, nota1: number, nota2: number) {
    this.nome = nome;
    this.nota1 = nota1;
    this.nota2 = nota2;
  }

  public getNome(): string {
    return this.nome;
  }

  // Responsabilidade única: quem sabe calcular a média é o próprio aluno.
  // A turma só pergunta "qual é a sua média?".
  public getMedia(): number {
    return (this.nota1 + this.nota2) / 2;
  }

  public isAprovado(): boolean {
    return this.getMedia() >= 6;
  }

  public getSituacao(): string {
    if (this.isAprovado())
      return "aprovado";
    else
      return "reprovado";
  }
}
