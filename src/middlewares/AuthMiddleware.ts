import { NextFunction, Request, Response } from "express";
// Tipos do Express:
// - Request → dados da requisição
// - Response → resposta
// - NextFunction → função que passa para o próximo middleware

import jwt from "jsonwebtoken";
// Biblioteca usada para validar (verificar) o token JWT

import { authConfig } from "../config/auth";
// Configuração do JWT (secret e tempo de expiração)

// Interface que representa os dados que estão dentro do token
// (payload que foi gerado no login)
interface TokenPayload {
  id: number;
  email: string;
  iat: number; // momento em que o token foi criado
  exp: number; // momento em que o token expira
}

// Extensão do Request do Express
// Aqui estamos dizendo: "o req também pode ter userId"
declare global {
  namespace Express {
    interface Request {
      userId?: number;
    }
  }
}

// Middleware de autenticação
export class AuthMiddleware {

  // Função que será usada nas rotas protegidas
  authenticateToken(req: Request, res: Response, next: NextFunction) {

    // =========================
    // 1. PEGAR O HEADER
    // =========================
    const authHeader = req.headers.authorization;

    // Se não existir token → não autorizado
    if (!authHeader) {
      return res.status(401).json({ message: "Token not provided" });
    }

    // =========================
    // 2. VALIDAR FORMATO
    // =========================
    // Esperado: "Bearer TOKEN_AQUI"
    const parts = authHeader.split(" ");

    if (parts.length !== 2) {
      return res.status(401).json({ message: "Token mal formatado" });
    }

    const [bearer, token] = parts;

    // Verifica se começa com "Bearer"
    if (bearer !== "Bearer") {
      return res.status(401).json({ message: "Token inválido" });
    }

    // =========================
    // 3. VALIDAR TOKEN
    // =========================
    try {

      // Verifica se o token é válido usando a chave secreta
      const decoded = jwt.verify(token, authConfig.secret) as TokenPayload;

      // Salva o ID do usuário dentro da requisição
      // Isso permite usar depois nas rotas (ex: /me)
      req.userId = decoded.id;

      // Passa para o próximo passo (controller)
      next();

    } catch {

      // Se der erro → token inválido ou expirado
      return res.status(401).json({ message: "Token inválido ou expirado" });
    }
  }
}