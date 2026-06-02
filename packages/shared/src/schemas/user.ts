import { z } from "zod";
import { timestampsSchema, uuidSchema } from "./common";

export const userSchema = z.object({
  id: uuidSchema,
  organizationId: uuidSchema,
  email: z.string().email(),
  name: z.string().min(1),
  phone: z.string().nullable(),
  avatarUrl: z.string().nullable(),
  passwordHash: z.string().nullable(),
  isActive: z.boolean(),
  ...timestampsSchema.shape,
});

export type User = z.infer<typeof userSchema>;

export const createUserSchema = userSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  passwordHash: true,
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
