import { Router } from "express";
// Importa o Router do Express para criar rotas organizadas

import { UserRepository } from "../repositories/UserRepository";
// Importa o Repository (acesso ao banco)

import { AuthService } from "../services/AuthService";
// Importa o Service (regras de negócio)

import { AuthController } from "../controllers/AuthController";
// Importa o Controller (recebe requisição e responde)

import { AuthMiddleware } from "../middlewares/AuthMiddleware";
// Importa o Middleware (protege rotas com JWT)

const router = Router();
// Cria uma instância do roteador

// =========================
// INJEÇÃO DE DEPENDÊNCIAS
// =========================

// Cria o repository (camada de banco)
const userRepository = new UserRepository();

// Injeta o repository no service
const authService = new AuthService(userRepository);

// Injeta o service no controller
const authController = new AuthController(authService);

// Instancia o middleware
const authMiddleware = new AuthMiddleware();

// =========================
// ROTAS
// =========================

// Rota de cadastro de usuário
router.post("/register", authController.register);

// Rota de login (gera JWT)
router.post("/login", authController.login);

// Rota protegida (precisa de token)
// Primeiro passa pelo middleware → depois vai pro controller
router.get("/me", authMiddleware.authenticateToken, authController.me);

// Exporta as rotas para serem usadas no server.ts
export default router;