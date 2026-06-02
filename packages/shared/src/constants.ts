/** Backstage — tenant fixo até existir tabela organizations (V1.1+) */
export const BACKSTAGE_ORG_ID = "00000000-0000-4000-8000-000000000001";

/** Cargos que podem criar uma nova produção (PRD) */
export const PRODUCTION_CREATOR_ROLE_SLUGS = [
  "director",
  "executive_producer",
  "producer",
] as const;
