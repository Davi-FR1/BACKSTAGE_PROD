import { z } from "zod";
import { timestampsSchema, uuidSchema } from "./common";

/** Itens JSONB temporários até call_sheet_items (V1.1+) */
export const callSheetItemSchema = z.object({
  time: z.string().min(1),
  type: z.string().min(1),
  label: z.string().min(1),
  sceneId: uuidSchema.nullable().optional(),
  notes: z.string().optional(),
});

export type CallSheetItem = z.infer<typeof callSheetItemSchema>;

export const callSheetSchema = z.object({
  id: uuidSchema,
  productionId: uuidSchema,
  date: z.coerce.date(),
  title: z.string().nullable(),
  generalCallTime: z.string().nullable(),
  items: z.array(callSheetItemSchema),
  generatedFromSchedule: z.boolean(),
  pdfUrl: z.string().nullable(),
  createdById: uuidSchema.nullable(),
  ...timestampsSchema.shape,
});

export type CallSheet = z.infer<typeof callSheetSchema>;

export const createCallSheetSchema = callSheetSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  pdfUrl: true,
});

export type CreateCallSheetInput = z.infer<typeof createCallSheetSchema>;
