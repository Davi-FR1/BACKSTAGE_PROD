import { IsEmail, IsOptional, IsString } from "class-validator";

export class MockLoginDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsString()
  name?: string;

  /** Cargo para permissões de bootstrap (ex.: producer ao criar 1ª produção) */
  @IsOptional()
  @IsString()
  roleSlug?: string;
}
