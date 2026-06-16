import { z } from "zod";

const yesNo = z.enum(["sim", "nao"], { message: 'Valor deve ser "sim" ou "nao".' });

const status = z.enum(
  ["Aguardando área técnica", "Área técnica retornou", "Finalizado", "Sobrestado"],
  { message: "Status inválido." }
);

const base = z.object({
  nup: z
    .string()
    .regex(/^\d{5}\.\d{6}\/\d{4}$/, "NUP deve seguir o formato 00000.000000/0000."),
  is_new: yesNo,
  recommendation_report: z.string().max(50).optional().nullable(),
  id_demand_subject: z.number({ message: "id_demand_subject deve ser um número." }).int().positive(),
  technology: z.string().max(255).optional().nullable(),
  technical_area_return: yesNo,
  cgitec_review: yesNo,
  status,
});

export const createProtocolSchema = base;
export const updateProtocolSchema = base.partial();
