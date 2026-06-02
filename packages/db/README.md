# @prod/db

Schema Prisma MVP do PROD (8 models).

## Setup local

```bash
# Na raiz do monorepo
cp .env.example packages/db/.env
docker compose -f infrastructure/docker/docker-compose.yml up -d
pnpm install
pnpm db:migrate
pnpm db:seed
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `pnpm db:generate` | Gera o Prisma Client |
| `pnpm db:migrate` | Cria/aplica migrations em dev |
| `pnpm db:seed` | Popula catálogo de roles |
| `pnpm db:studio` | Abre Prisma Studio |
