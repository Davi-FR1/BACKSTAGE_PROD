# PROD - Arquitetura

## Estrutura

prod/
├── apps/
│   ├── api
│   ├── web
│   └── worker
├── packages/
│   ├── db
│   ├── shared
│   └── permissions
├── infrastructure/
│   └── docker
└── docs/

## Stack

Backend:
- NestJS

Banco:
- PostgreSQL
- Prisma

Permissões:
- @prod/permissions

Tipos e validações:
- @prod/shared
- Zod

Autenticação atual:
- Mock JWT para desenvolvimento

## Fluxo principal

Usuário
↓
Produção
↓
Membros
↓
Roteiros
↓
Cenas
↓
Cronograma
↓
Ordem do Dia
