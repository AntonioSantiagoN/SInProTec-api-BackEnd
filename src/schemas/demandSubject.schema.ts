import { z } from "zod";

export const createDemandSubjectSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório.").max(255),
});
