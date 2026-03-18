// DTO (Data Transfer Object) usado no processo de login
// Ele serve para padronizar e validar os dados que vêm da requisição
export class LoginDto {

  // Propriedades que representam os dados esperados
  email: string;
  password: string;

  // Construtor: recebe os dados e atribui às propriedades
  constructor(email: string, password: string) {
    this.email = email;
    this.password = password;
  }

  // Método responsável por validar os dados recebidos
  validar() {

    // Verifica se email ou senha não foram enviados (undefined, null ou vazio)
    if (!this.email || !this.password) {

      // Retorna mensagem de erro (padrão simples)
      return "Email e password são obrigatórios";
    }

    // Se estiver tudo ok, retorna null (sem erro)
    return null;
  }
}