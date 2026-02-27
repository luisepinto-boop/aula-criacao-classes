import { Usuario } from "../models/Usuario";
import { UsuarioDTO } from "../dtos/UsuarioDTO";

export class UsuarioService {
  private usuarios: Usuario[] = [];
  private contadorId = 1;

  // CADASTRO
  public cadastrar(dto: UsuarioDTO): Usuario {
    const usuario = new Usuario(
      this.contadorId++,
      dto.nome,
      dto.email,
      dto.idade
    );

    this.usuarios.push(usuario);
    return usuario;
  }

  // LISTAGEM GERAL
  public listarTodos(): Usuario[] {
    return this.usuarios;
  }

  // LISTAGEM POR ID
  public buscarPorId(id: number): Usuario | undefined {
    return this.usuarios.find(u => u.getId() === id);
  }
}