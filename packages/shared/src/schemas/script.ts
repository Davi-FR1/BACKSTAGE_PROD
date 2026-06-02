import { z } from "zod";
import { uuidSchema } from "./common";

export const scriptSchema = z.object({
  id: uuidSchema,
  productionId: uuidSchema,
  versionLabel: z.string().min(1),
  revisionLabel: z.string().nullable(),
  fileUrl: z.string().nullable(),
  isActive: z.boolean(),
  notes: z.string().nullable(),
  uploadedById: uuidSchema.nullable(),
  createdAt: z.coerce.date(),
});

export type Script = z.infer<typeof scriptSchema>;

export const createScriptSchema = scriptSchema.omit({
  id: true,
  createdAt: true,
  isActive: true,
});

export type CreateScriptInput = z.infer<typeof createScriptSchema>;
