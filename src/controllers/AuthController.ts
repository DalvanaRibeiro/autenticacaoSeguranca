import { Request, Response } from "express";
// Importa os tipos do Express para tipar requisição (req) e resposta (res)

import { AuthService } from "../services/AuthService";
// Importa o service responsável pela regra de negócio (login, registro, etc)

import { RegisterDto } from "../dtos/RegisterDto";
import { LoginDto } from "../dtos/LoginDto";
// Importa os DTOs (Data Transfer Object)
// Eles servem para validar e padronizar os dados recebidos da requisição

export class AuthController {

  // Injeta o AuthService via construtor (boa prática: injeção de dependência)
  constructor(private authService: AuthService) {}

  // =========================
  // ROTA: REGISTER (cadastro)
  // =========================
  register = async (req: Request, res: Response) => {

    // Extrai os dados do corpo da requisição (JSON enviado pelo cliente)
    const { nome, email, password } = req.body;

    // Cria um DTO com os dados
    // Aqui pode ocorrer validação (ex: regex de email, senha forte, etc)
    const dto = new RegisterDto(nome, email, password);

    // Chama o service que contém a lógica de negócio
    const result = await this.authService.register(dto);

    // Retorna a resposta padrão do service (status + body)
    return res.status(result.status).json(result.body);
  };

  // =========================
  // ROTA: LOGIN
  // =========================
  login = async (req: Request, res: Response) => {

    // Extrai email e senha do corpo da requisição
    const { email, password } = req.body;

    // Cria DTO para validar os dados de login
    const dto = new LoginDto(email, password);

    // Chama o service para autenticar o usuário
    // Aqui normalmente ocorre:
    // - busca no banco
    // - comparação com bcrypt
    // - geração de JWT
    const result = await this.authService.login(dto);

    // Retorna o token ou erro
    return res.status(result.status).json(result.body);
  };

  // =========================
  // ROTA: ME (usuário logado)
  // =========================
  me = async (req: Request, res: Response) => {

    // Verifica se o usuário está autenticado
    // O userId geralmente é colocado no request por um middleware JWT
    if (!req.userId) {
      return res.status(401).json({ message: "Não autenticado" });
    }

    // Busca os dados do usuário logado
    const result = await this.authService.me(req.userId);

    // Retorna os dados do usuário
    return res.status(result.status).json(result.body);
  };
}