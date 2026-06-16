import { z } from "zod";

export const createObservationSchema = z.object({
  text_observation: z.string().optional().nullable(),
});
