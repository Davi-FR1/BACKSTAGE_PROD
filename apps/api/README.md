# @prod/api

API NestJS do PROD (MVP).

## Endpoints

| Método | Rota | Auth | Permissão |
|--------|------|------|-----------|
| GET | `/api/v1/health` | — | — |
| POST | `/api/v1/auth/mock-login` | — | — |
| GET | `/api/v1/users/me` | JWT | — |
| GET | `/api/v1/productions` | JWT | production:read |
| POST | `/api/v1/productions` | JWT | production:create |
| GET | `/api/v1/productions/:id` | JWT | production:read |
| PATCH | `/api/v1/productions/:id` | JWT | production:update |
| DELETE | `/api/v1/productions/:id` | JWT | production:delete |
| GET | `/api/v1/productions/:id/members` | JWT | member:read |
| POST | `/api/v1/productions/:id/members` | JWT | member:write |

## Dev

```bash
cp .env.example .env
pnpm dev
```
