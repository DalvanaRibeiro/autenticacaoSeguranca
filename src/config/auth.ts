// Exporta um objeto de configuração chamado "authConfig"
// Esse objeto será usado em outras partes do sistema (ex: geração de JWT)
export const authConfig = {

  // "secret" é a chave secreta usada para assinar o token JWT
  // Ela garante que o token não possa ser falsificado
  // Primeiro tenta pegar do arquivo .env (mais seguro)
  // Se não existir, usa "segredo" como valor padrão (não recomendado em produção)
  secret: process.env.JWT_SECRET || "segredo",

  // "expiresIn" define o tempo de validade do token
  // Nesse caso, "1d" significa que o token expira em 1 dia
  // Após esse tempo, o usuário precisa fazer login novamente
  expiresIn: "1d"
}