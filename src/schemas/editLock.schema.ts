import { z } from "zod";

export const editLockSchema = z.object({
  entity_name: z.enum(["Protocol", "ConitecMonitoring"], {
    message: 'entity_name deve ser "Protocol" ou "ConitecMonitoring".',
  }),
  entity_id: z.number({ message: "entity_id deve ser um número." }).int().positive(),
});
