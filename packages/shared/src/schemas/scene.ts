import { z } from "zod";
import { DayNightSchema, IntExtSchema } from "../enums";
import { timestampsSchema, uuidSchema } from "./common";

/** Personagens em JSON até existir tabela characters (V1.1+) */
export const sceneCharacterSchema = z.object({
  name: z.string().min(1),
  notes: z.string().optional(),
});

export type SceneCharacter = z.infer<typeof sceneCharacterSchema>;

export const sceneSchema = z.object({
  id: uuidSchema,
  productionId: uuidSchema,
  scriptId: uuidSchema.nullable(),
  sceneNumber: z.string().min(1),
  description: z.string().nullable(),
  locationText: z.string().nullable(),
  intExt: IntExtSchema.nullable(),
  dayNight: DayNightSchema.nullable(),
  characters: z.array(sceneCharacterSchema),
  sortOrder: z.number().int(),
  ...timestampsSchema.shape,
});

export type Scene = z.infer<typeof sceneSchema>;

export const createSceneSchema = sceneSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateSceneInput = z.infer<typeof createSceneSchema>;
