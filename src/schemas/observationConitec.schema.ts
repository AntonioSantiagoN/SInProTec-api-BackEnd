import { z } from "zod";

export const createObservationConitecSchema = z.object({
  text_observation: z.string().optional().nullable(),
});
