import { Type } from "class-transformer";
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
  ValidateIf,
  ValidateNested,
} from "class-validator";
import type { DayNight, IntExt } from "@prod/shared";
import { DayNightSchema, IntExtSchema } from "@prod/shared";

const IntExtEnum = IntExtSchema.enum;
const DayNightEnum = DayNightSchema.enum;

export class SceneCharacterDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class CreateSceneDto {
  @IsString()
  @MinLength(1)
  sceneNumber!: string;

  @IsOptional()
  @IsUUID()
  scriptId?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  locationText?: string;

  @IsOptional()
  @IsEnum(IntExtEnum)
  intExt?: IntExt;

  @IsOptional()
  @IsEnum(DayNightEnum)
  dayNight?: DayNight;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SceneCharacterDto)
  characters?: SceneCharacterDto[];

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}

export class UpdateSceneDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  sceneNumber?: string;

  @IsOptional()
  @ValidateIf((_obj, value) => value !== null)
  @IsUUID()
  scriptId?: string | null;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  locationText?: string | null;

  @IsOptional()
  @IsEnum(IntExtEnum)
  intExt?: IntExt | null;

  @IsOptional()
  @IsEnum(DayNightEnum)
  dayNight?: DayNight | null;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SceneCharacterDto)
  characters?: SceneCharacterDto[];

  @IsOptional()
  @IsInt()
  sortOrder?: number;
}
