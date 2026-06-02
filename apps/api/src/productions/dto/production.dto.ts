import {
  IsDateString,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from "class-validator";
import type { ProductionStatus, ProductionType } from "@prod/shared";
import { ProductionStatusSchema, ProductionTypeSchema } from "@prod/shared";

const ProductionTypeEnum = ProductionTypeSchema.enum;
const ProductionStatusEnum = ProductionStatusSchema.enum;

export class CreateProductionDto {
  @IsString()
  @MinLength(1)
  name!: string;

  @IsEnum(ProductionTypeEnum)
  type!: ProductionType;

  @IsOptional()
  @IsString()
  productionCompany?: string;

  @IsOptional()
  @IsString()
  synopsis?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  expectedEndDate?: string;
}

export class UpdateProductionDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string;

  @IsOptional()
  @IsEnum(ProductionTypeEnum)
  type?: ProductionType;

  @IsOptional()
  @IsString()
  productionCompany?: string;

  @IsOptional()
  @IsString()
  synopsis?: string;

  @IsOptional()
  @IsEnum(ProductionStatusEnum)
  status?: ProductionStatus;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  expectedEndDate?: string;
}
