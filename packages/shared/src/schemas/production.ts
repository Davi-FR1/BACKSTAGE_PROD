import { z } from "zod";
import { ProductionStatusSchema, ProductionTypeSchema } from "../enums";
import { timestampsSchema, uuidSchema } from "./common";

export const productionSchema = z.object({
  id: uuidSchema,
  organizationId: uuidSchema,
  name: z.string().min(1),
  type: ProductionTypeSchema,
  productionCompany: z.string().nullable(),
  synopsis: z.string().nullable(),
  status: ProductionStatusSchema,
  startDate: z.coerce.date().nullable(),
  expectedEndDate: z.coerce.date().nullable(),
  createdById: uuidSchema,
  ...timestampsSchema.shape,
});

export type Production = z.infer<typeof productionSchema>;

export const createProductionSchema = productionSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  createdById: true,
  status: true,
});

export type CreateProductionInput = z.infer<typeof createProductionSchema>;
