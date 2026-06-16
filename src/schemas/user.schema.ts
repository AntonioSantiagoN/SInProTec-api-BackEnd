import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().min(1, "Nome não pode ser vazio.").optional(),
  surname: z.string().min(1, "Sobrenome não pode ser vazio.").optional(),
  email: z.string().email("E-mail inválido.").optional(),
  role: z.enum(["admin", "colaborador", "leitor"]).optional(),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres.").optional(),
});
