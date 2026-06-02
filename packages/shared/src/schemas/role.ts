import { z } from "zod";
import {
  DepartmentSchema,
  PermissionScopeSchema,
  PermissionTierSchema,
} from "../enums";
import { uuidSchema } from "./common";

export const roleSchema = z.object({
  id: uuidSchema,
  slug: z.string().min(1),
  name: z.string().min(1),
  tier: PermissionTierSchema,
  scope: PermissionScopeSchema,
  defaultDepartment: DepartmentSchema.nullable(),
  description: z.string().nullable(),
  createdAt: z.coerce.date(),
});

export type Role = z.infer<typeof roleSchema>;
