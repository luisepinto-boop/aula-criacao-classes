export class Usuario {
  private id: number;
  private nome: string;
  private email: string;
  private idade?: number;

  constructor(id: number, nome: string, email: string, idade?: number) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.idade = idade;
  }

  // GETTERS
  public getId(): number {
    return this.id;
  }

  public getNome(): string {
    return this.nome;
  }

  public getEmail(): string {
    return this.email;
  }

  public getIdade(): number | undefined {
    return this.idade;
  }

  // SETTERS
  public setNome(nome: string): void {
    this.nome = nome;
  }

  public setEmail(email: string): void {
    this.email = email;
  }

  public setIdade(idade: number): void {
    this.idade = idade;
  }
}