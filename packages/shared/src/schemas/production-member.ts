import { z } from "zod";
import { DepartmentSchema } from "../enums";
import { uuidSchema } from "./common";

export const productionMemberSchema = z.object({
  id: uuidSchema,
  productionId: uuidSchema,
  userId: uuidSchema,
  roleId: uuidSchema,
  department: DepartmentSchema,
  joinedAt: z.coerce.date(),
});

export type ProductionMember = z.infer<typeof productionMemberSchema>;

export const createProductionMemberSchema = productionMemberSchema.omit({
  id: true,
  joinedAt: true,
});

export type CreateProductionMemberInput = z.infer<
  typeof createProductionMemberSchema
>;
