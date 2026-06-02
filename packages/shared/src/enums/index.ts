import { z } from "zod";

/**
 * Valores espelhados do schema Prisma (@prod/db).
 * Mantenha sincronizado com packages/db/prisma/schema.prisma
 */

export const ProductionTypeSchema = z.enum([
  "SHORT_FILM",
  "FEATURE_FILM",
  "SERIES",
  "DOCUMENTARY",
  "MUSIC_VIDEO",
  "COMMERCIAL",
  "INTERNET_CONTENT",
]);
export type ProductionType = z.infer<typeof ProductionTypeSchema>;
export const ProductionType = ProductionTypeSchema.enum;

export const ProductionStatusSchema = z.enum([
  "DRAFT",
  "PRE_PRODUCTION",
  "PRODUCTION",
  "WRAPPED",
  "ARCHIVED",
]);
export type ProductionStatus = z.infer<typeof ProductionStatusSchema>;
export const ProductionStatus = ProductionStatusSchema.enum;

export const DepartmentSchema = z.enum([
  "DIRECTION",
  "ART",
  "PHOTOGRAPHY",
  "SOUND",
  "CASTING",
  "PRODUCTION",
  "WARDROBE",
  "MAKEUP",
  "PROPS",
]);
export type Department = z.infer<typeof DepartmentSchema>;
export const Department = DepartmentSchema.enum;

export const PermissionTierSchema = z.enum([
  "PRODUCTION_ADMIN",
  "DEPARTMENT_HEAD",
  "DEPARTMENT_MEMBER",
  "CAST_LIMITED",
]);
export type PermissionTier = z.infer<typeof PermissionTierSchema>;
export const PermissionTier = PermissionTierSchema.enum;

export const PermissionScopeSchema = z.enum([
  "PRODUCTION_FULL",
  "DEPARTMENT_READ_ALL",
  "DEPARTMENT_ONLY",
  "CAST_SELF",
]);
export type PermissionScope = z.infer<typeof PermissionScopeSchema>;
export const PermissionScope = PermissionScopeSchema.enum;

export const IntExtSchema = z.enum(["INT", "EXT"]);
export type IntExt = z.infer<typeof IntExtSchema>;
export const IntExt = IntExtSchema.enum;

export const DayNightSchema = z.enum(["DAY", "NIGHT"]);
export type DayNight = z.infer<typeof DayNightSchema>;
export const DayNight = DayNightSchema.enum;

export const ScheduleEventTypeSchema = z.enum([
  "SHOOT",
  "REHEARSAL",
  "MEETING",
  "DELIVERY",
]);
export type ScheduleEventType = z.infer<typeof ScheduleEventTypeSchema>;
export const ScheduleEventType = ScheduleEventTypeSchema.enum;
