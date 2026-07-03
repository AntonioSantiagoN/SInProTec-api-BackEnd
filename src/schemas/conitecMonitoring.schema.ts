import { z } from "zod";

const responsibleArea = z.enum(
  ["CGAE", "CGAE/CGRAR", "CGCAN", "CGRAR", "CGRAR/DAHU", "CGSH", "CGSNT", "CGSPD", "DAHUD"],
  { message: "Área responsável inválida." }
);

const seiRegex = /^\d{5}\.\d{6}\/\d{4}-\d{2}$/;

const base = z.object({
  tecnologia: z.string().min(1).max(255),
  portaria_incorporacao: z.string().min(1).max(100),
  relatorio_recomendacao: z.string().max(100).optional().nullable(),
  data_incorporacao: z.coerce.date().optional().nullable(),
  limite_disponibilizacao: z.coerce.date().optional().nullable(),
  data_disponibilizacao: z.coerce.date().optional().nullable(),
  status: z.string().optional().nullable(),
  portaria_disponibilizacao: z.string().max(100).optional().nullable(),
  codigo_procedimento: z.string().min(1).max(50),
  area_responsavel: responsibleArea,
  sei: z.string().regex(seiRegex, "SEI deve seguir o formato 00000.000000/0000-00."),
});

export const createConitecMonitoringSchema = base;
export const updateConitecMonitoringSchema = base.partial();
