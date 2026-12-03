/**
 * Regras de senha forte usadas no cadastro e na redefinição.
 * Retorna a mensagem de erro, ou null se a senha for válida.
 */
export function validarSenha(senha: string): string | null {
  if (senha.length < 8) return "A senha deve ter pelo menos 8 caracteres.";
  // O bcrypt da API só considera os primeiros 72 bytes.
  if (new TextEncoder().encode(senha).length > 72) return "A senha deve ter no máximo 72 caracteres.";

  const faltando: string[] = [];
  if (!/\p{Lu}/u.test(senha)) faltando.push("uma letra maiúscula");
  if (!/\p{N}/u.test(senha)) faltando.push("um número");
  if (!/[^\p{L}\p{N}\s]/u.test(senha)) faltando.push("um caractere especial");
  if (faltando.length === 0) return null;

  const lista = faltando.length === 1 ? faltando[0] : `${faltando.slice(0, -1).join(", ")} e ${faltando[faltando.length - 1]}`;
  return `A senha deve conter pelo menos ${lista}.`;
}
