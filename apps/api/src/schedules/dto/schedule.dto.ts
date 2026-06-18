import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
} from "class-validator";
import { ScheduleEventType } from "@prod/shared";

export class CreateScheduleDto {
  @IsEnum(ScheduleEventType)
  type!: ScheduleEventType;

  @IsString()
  title!: string;

  @IsDateString()
  startsAt!: string;

  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @IsOptional()
  @IsString()
  locationText?: string;

  @IsOptional()
  @IsUUID()
  sceneId?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class UpdateScheduleDto {
  @IsOptional()
  @IsEnum(ScheduleEventType)
  type?: ScheduleEventType;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsDateString()
  startsAt?: string;

  @IsOptional()
  @IsDateString()
  endsAt?: string;

  @IsOptional()
  @IsString()
  locationText?: string;

  @IsOptional()
  @IsUUID()
  sceneId?: string | null;

  @IsOptional()
  @IsString()
  notes?: string | null;
}
