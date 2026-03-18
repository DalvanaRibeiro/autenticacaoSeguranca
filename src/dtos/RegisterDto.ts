// DTO (Data Transfer Object) para cadastro de usuário
// Responsável por validar os dados antes de enviar para o Service
export class RegisterDto {

  // Propriedades esperadas no cadastro
  nome: string;
  email: string;
  password: string;

  // Construtor: recebe os dados vindos do Controller
  constructor(nome: string, email: string, password: string) {
    this.nome = nome;
    this.email = email;
    this.password = password;
  }

  // Método de validação dos dados
  validar() {

    // =========================
    // EXPRESSÕES REGULARES (Regex)
    // =========================

    // Nome: apenas letras (incluindo acentos) e espaços, mínimo 3 caracteres
    const nomeRegex = /^[A-Za-zÀ-ÿ\s]{3,}$/;

    // Email: formato básico (texto@texto.dominio)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Senha:
    // - mínimo 6 caracteres
    // - pelo menos 1 letra maiúscula
    // - pelo menos 1 número
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;

    // =========================
    // VALIDAÇÕES
    // =========================

    // Verifica se algum campo está vazio
    if (!this.nome || !this.email || !this.password) {
      return "Nome, email e password são obrigatórios";
    }

    // Valida o nome usando regex
    if (!nomeRegex.test(this.nome)) {
      return "Nome inválido";
    }

    // Valida o email usando regex
    if (!emailRegex.test(this.email)) {
      return "Email inválido";
    }

    // Valida a senha com regras de segurança
    if (!passwordRegex.test(this.password)) {
      return "A password deve ter no mínimo 6 caracteres, 1 letra maiúscula e 1 número";
    }

    // Se tudo estiver correto, retorna null (sem erro)
    return null;
  }
}