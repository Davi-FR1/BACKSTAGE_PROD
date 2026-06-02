import { IsOptional, IsString, MinLength } from "class-validator";

export class CreateScriptDto {
  @IsString()
  @MinLength(1)
  versionLabel!: string;

  @IsOptional()
  @IsString()
  revisionLabel?: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
