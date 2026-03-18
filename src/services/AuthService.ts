import bcrypt from "bcrypt";
// Importa a biblioteca bcrypt
// Ela é usada para criptografar a senha antes de salvar no banco
// e também para comparar a senha digitada com a senha criptografada

import jwt from "jsonwebtoken";
// Importa a biblioteca jsonwebtoken
// Ela é usada para gerar o token JWT no login

import { UserRepository } from "../repositories/UserRepository";
// Importa o repository responsável por acessar a tabela de usuários no banco

import { RegisterDto } from "../dtos/RegisterDto";
import { LoginDto } from "../dtos/LoginDto";
// Importa os DTOs usados para validar os dados de cadastro e login

import { authConfig } from "../config/auth";
// Importa as configurações do JWT, como secret e tempo de expiração

export class AuthService {

  // O service recebe o repository no construtor
  // Isso permite usar os métodos do banco dentro da regra de negócio
  constructor(private userRepository: UserRepository) {}

  // ==================================================
  // MÉTODO DE CADASTRO
  // ==================================================
  async register(data: RegisterDto) {

    // Valida os dados usando o DTO
    const erro = data.validar();

    // Se houver erro de validação, retorna status 400
    if (erro) {
      return { status: 400, body: { message: erro } };
    }

    // Verifica se já existe usuário com esse email
    const existingUser = await this.userRepository.findByEmail(data.email);

    // Se já existir, retorna conflito (409)
    if (existingUser) {
      return { status: 409, body: { message: "Email já cadastrado" } };
    }

    // Criptografa a senha antes de salvar no banco
    // O número 10 é o salt rounds (nível de segurança)
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Cria o usuário no banco com a senha criptografada
    const user = await this.userRepository.create({
      nome: data.nome,
      email: data.email,
      password: hashedPassword,
    });

    // Retorna sucesso com os dados principais do usuário
    // Repare que não retorna a senha
    return {
      status: 201,
      body: {
        message: "Usuário cadastrado com sucesso",
        user: {
          id: user.id,
          nome: user.nome,
          email: user.email,
        },
      },
    };
  }

  // ==================================================
  // MÉTODO DE LOGIN
  // ==================================================
  async login(data: LoginDto) {

    // Valida os dados do login usando o DTO
    const erro = data.validar();

    // Se houver erro, retorna 400
    if (erro) {
      return { status: 400, body: { message: erro } };
    }

    // Busca o usuário pelo email no banco
    const user = await this.userRepository.findByEmail(data.email);

    // Se não encontrar o usuário, retorna erro de autenticação
    if (!user) {
      return { status: 401, body: { message: "Invalid email or password" } };
    }

    // Compara a senha digitada com a senha criptografada do banco
    const passwordMatch = await bcrypt.compare(data.password, user.password);

    // Se a senha não bater, retorna erro de autenticação
    if (!passwordMatch) {
      return { status: 401, body: { message: "Invalid email or password" } };
    }

    // Gera o token JWT com os dados do usuário
    const token = jwt.sign(
      { id: user.id, email: user.email }, // payload
      String(authConfig.secret),          // chave secreta
      {
        expiresIn: "1d",                  // tempo de expiração
      }
    );

    // Retorna sucesso com o token
    return {
      status: 200,
      body: {
        message: "Login realizado com sucesso",
        token,
      },
    };
  }

  // ==================================================
  // MÉTODO PARA BUSCAR DADOS DO USUÁRIO LOGADO
  // ==================================================
  async me(userId: number) {

    // Busca o usuário pelo ID
    const user = await this.userRepository.findById(userId);

    // Se não encontrar, retorna 404
    if (!user) {
      return { status: 404, body: { message: "Usuário não encontrado" } };
    }

    // Retorna os dados do usuário autenticado
    return {
      status: 200,
      body: {
        id: user.id,
        nome: user.nome,
        email: user.email,
      },
    };
  }
}