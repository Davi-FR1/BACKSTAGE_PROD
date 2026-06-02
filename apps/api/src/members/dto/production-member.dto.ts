import { IsEnum, IsString, IsUUID } from "class-validator";
import type { Department } from "@prod/shared";
import { DepartmentSchema } from "@prod/shared";

const DepartmentEnum = DepartmentSchema.enum;

export class AddProductionMemberDto {
  @IsUUID()
  userId!: string;

  @IsString()
  roleSlug!: string;

  @IsEnum(DepartmentEnum)
  department!: Department;
}

export class UpdateProductionMemberDto {
  @IsString()
  roleSlug!: string;

  @IsEnum(DepartmentEnum)
  department!: Department;
}
