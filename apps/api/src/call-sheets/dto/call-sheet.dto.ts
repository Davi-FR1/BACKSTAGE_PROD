import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";

export class CallSheetItemDto {
  @IsString()
  time!: string;

  @IsString()
  type!: string;

  @IsString()
  label!: string;

  @IsOptional()
  @IsUUID()
  sceneId?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class CreateCallSheetDto {
  @IsDateString()
  date!: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  generalCallTime?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CallSheetItemDto)
  items?: CallSheetItemDto[];

  @IsOptional()
  @IsBoolean()
  generatedFromSchedule?: boolean;
}

export class UpdateCallSheetDto {
  @IsOptional()
  @IsDateString()
  date?: string;

  @IsOptional()
  @IsString()
  title?: string | null;

  @IsOptional()
  @IsString()
  generalCallTime?: string | null;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CallSheetItemDto)
  items?: CallSheetItemDto[];

  @IsOptional()
  @IsBoolean()
  generatedFromSchedule?: boolean;
}
