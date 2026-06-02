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
| POST | `/api/v1/productions/:productionId/scripts` | JWT | script:write |
| GET | `/api/v1/productions/:productionId/scripts` | JWT | script:read |
| GET | `/api/v1/productions/:productionId/scripts/active` | JWT | script:read |
| PATCH | `/api/v1/productions/:productionId/scripts/:scriptId/activate` | JWT | script:write |
| POST | `/api/v1/productions/:productionId/scenes` | JWT | scene:write |
| GET | `/api/v1/productions/:productionId/scenes` | JWT | scene:read |
| GET | `/api/v1/productions/:productionId/scenes/:sceneId` | JWT | scene:read |
| PATCH | `/api/v1/productions/:productionId/scenes/:sceneId` | JWT | scene:write |
| DELETE | `/api/v1/productions/:productionId/scenes/:sceneId` | JWT | scene:write |

## Dev

```bash
cp .env.example .env
pnpm api:dev
```

## Teste rápido (scripts + scenes)

```bash
# Login produtor
curl -s -X POST http://localhost:3001/api/v1/auth/mock-login \
  -H "Content-Type: application/json" \
  -d '{"email":"produtor@backstage.local","roleSlug":"producer"}'

export TOKEN="<accessToken>"
export PRODUCTION_ID="<uuid da produção>"

# Criar versão de roteiro
curl -s -X POST "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scripts" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"versionLabel":"v1","revisionLabel":"1st draft","notes":"Versão inicial"}'

export SCRIPT_ID="<id retornado>"

# Ativar roteiro
curl -s -X PATCH "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scripts/$SCRIPT_ID/activate" \
  -H "Authorization: Bearer $TOKEN"

# Listar versões / buscar ativa
curl -s "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scripts" \
  -H "Authorization: Bearer $TOKEN"

curl -s "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scripts/active" \
  -H "Authorization: Bearer $TOKEN"

# Criar cena
curl -s -X POST "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scenes" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "sceneNumber": "1",
    "scriptId": "'"$SCRIPT_ID"'",
    "description": "INT. CASA - DIA",
    "locationText": "Casa da protagonista",
    "intExt": "INT",
    "dayNight": "DAY",
    "characters": [{"name": "Ana", "notes": "Figurino casual"}],
    "sortOrder": 1
  }'

export SCENE_ID="<id retornado>"

# Listar / buscar / atualizar / deletar cena
curl -s "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scenes" \
  -H "Authorization: Bearer $TOKEN"

curl -s "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scenes/$SCENE_ID" \
  -H "Authorization: Bearer $TOKEN"

curl -s -X PATCH "http://localhost:3001/api/v1/productions/$PRODUCTION_ID/scenes/$SCENE_ID" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"description": "INT. CASA - MANHÃ"}'
```
