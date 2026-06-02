import { z } from "zod";

export const uuidSchema = z.string().uuid();

export const timestampsSchema = z.object({
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
});
