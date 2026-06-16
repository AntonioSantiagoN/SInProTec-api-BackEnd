import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido."),
  password: z.string().min(1, "Password é obrigatório."),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório."),
  surname: z.string().min(1, "Sobrenome é obrigatório."),
  email: z.string().email("E-mail inválido."),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres."),
  role: z.enum(["admin", "colaborador", "leitor"]).optional(),
});
