import { AppDataSource } from "../config/data-source";
// Importa a conexão com o banco (DataSource do TypeORM)

import { User } from "../models/User";
// Importa a entidade User (representa a tabela no banco)

// Repository = camada responsável por acessar o banco de dados
export class UserRepository {

  // Cria uma instância do repositório do TypeORM para a entidade User
  private repository = AppDataSource.getRepository(User);

  // =========================
  // CRIAR USUÁRIO
  // =========================
  async create(data: Partial<User>) {

    // "create" monta um objeto User em memória (ainda não salva no banco)
    const user = this.repository.create(data);

    // "save" persiste no banco (INSERT ou UPDATE)
    return await this.repository.save(user);
  }

  // =========================
  // BUSCAR POR EMAIL
  // =========================
  async findByEmail(email: string) {

    // Busca um usuário pelo campo email
    // Retorna o usuário ou null se não encontrar
    return await this.repository.findOne({
      where: { email },
    });
  }

  // =========================
  // BUSCAR POR ID
  // =========================
  async findById(id: number) {

    // Busca um usuário pelo ID (chave primária)
    return await this.repository.findOne({
      where: { id },
    });
  }
}