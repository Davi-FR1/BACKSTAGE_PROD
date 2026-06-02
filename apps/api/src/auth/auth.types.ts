export interface AuthUser {
  id: string;
  email: string;
  /** Cargo dev informado no mock-login (antes de entrar em uma produção) */
  devRoleSlug?: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  devRoleSlug?: string;
}
