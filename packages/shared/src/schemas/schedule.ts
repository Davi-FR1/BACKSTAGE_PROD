import { z } from "zod";
import { ScheduleEventTypeSchema } from "../enums";
import { timestampsSchema, uuidSchema } from "./common";

export const scheduleSchema = z.object({
  id: uuidSchema,
  productionId: uuidSchema,
  type: ScheduleEventTypeSchema,
  title: z.string().min(1),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date().nullable(),
  locationText: z.string().nullable(),
  sceneId: uuidSchema.nullable(),
  notes: z.string().nullable(),
  ...timestampsSchema.shape,
});

export type Schedule = z.infer<typeof scheduleSchema>;

export const createScheduleSchema = scheduleSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateScheduleInput = z.infer<typeof createScheduleSchema>;
