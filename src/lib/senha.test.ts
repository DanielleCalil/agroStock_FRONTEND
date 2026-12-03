import { describe, expect, it } from "vitest";
import { validarSenha } from "./senha";

describe("validarSenha", () => {
  it("aceita senha com maiúscula, número e caractere especial", () => {
    expect(validarSenha("Senha@1234")).toBeNull();
    expect(validarSenha("Ção#2024ab")).toBeNull();
  });

  it("exige tamanho mínimo e máximo", () => {
    expect(validarSenha("Ab@1")).toBe("A senha deve ter pelo menos 8 caracteres.");
    expect(validarSenha("Ç@1" + "ç".repeat(36))).toBe("A senha deve ter no máximo 72 caracteres.");
  });

  it("aponta cada requisito ausente", () => {
    expect(validarSenha("senha@1234")).toBe("A senha deve conter pelo menos uma letra maiúscula.");
    expect(validarSenha("Senha@abcd")).toBe("A senha deve conter pelo menos um número.");
    expect(validarSenha("Senha12345")).toBe("A senha deve conter pelo menos um caractere especial.");
    expect(validarSenha("senha 1234")).toBe("A senha deve conter pelo menos uma letra maiúscula e um caractere especial.");
    expect(validarSenha("abcdefghij")).toBe(
      "A senha deve conter pelo menos uma letra maiúscula, um número e um caractere especial.",
    );
  });
});
