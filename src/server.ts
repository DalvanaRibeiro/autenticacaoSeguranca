import express from "express";
// Importa o framework Express (criação da API)

import cors from "cors";
// Importa o CORS → permite requisições de outros domínios (ex: frontend)

import dotenv from "dotenv";
// Importa dotenv → permite usar variáveis do arquivo .env

import { AppDataSource } from "./config/data-source";
// Importa a configuração de conexão com o banco (TypeORM)

import authRoutes from "./routes/authRoutes";
// Importa as rotas de autenticação

// Carrega as variáveis de ambiente do .env
dotenv.config();

// Cria a aplicação Express
const app = express();

// =========================
// MIDDLEWARES GLOBAIS
// =========================

// Libera requisições externas (frontend, apps, etc)
app.use(cors());

// Permite receber JSON no body das requisições
app.use(express.json());

// Permite receber dados de formulários (application/x-www-form-urlencoded)
app.use(express.urlencoded({ extended: true }));

// =========================
// ROTA TESTE
// =========================

// Rota simples para testar se a API está funcionando
app.get("/", (_req, res) => {
  res.json({ message: "API funcionando com MySQL" });
});

// =========================
// ROTAS PRINCIPAIS
// =========================

// Prefixo "/api" para organizar as rotas
// Ex: /api/login, /api/register, /api/me
app.use("/api", authRoutes);

// =========================
// PORTA DO SERVIDOR
// =========================

// Usa a porta do .env ou 3000 como padrão
const PORT = Number(process.env.PORT || 3000);

// =========================
// INICIALIZAÇÃO DO BANCO + SERVIDOR
// =========================

// Primeiro conecta no banco
AppDataSource.initialize()

  .then(() => {
    console.log("Banco conectado com sucesso!");

    // Só inicia o servidor depois que o banco estiver conectado
    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })

  .catch((error) => {
    // Caso dê erro na conexão com o banco
    console.error("Erro ao conectar com o banco:", error);
  });