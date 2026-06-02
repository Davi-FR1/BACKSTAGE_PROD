# Próximo Prompt para o Cursor

Implemente agora os módulos Schedules e Call Sheets na API do Prod.

Contexto:
A API já possui:
- Auth mock JWT
- Users
- Productions
- Production Members
- Scripts
- Scenes
- PermissionGuard com @prod/permissions
- Banco Prisma com tabelas Schedule e CallSheet

Objetivo:
Completar o fluxo operacional MVP:

Produção
↓
Roteiro
↓
Cenas
↓
Cronograma
↓
Ordem do Dia

Escopo permitido:
- Criar SchedulesModule
- Criar CallSheetsModule
- Criar controllers, services e DTOs
- Usar o schema Prisma atual
- Usar @prod/shared
- Usar @prod/permissions
- Registrar módulos no AppModule
- Atualizar README da API
- Atualizar docs/current-state.md ao final

Não fazer:
- Não criar frontend
- Não alterar schema Prisma
- Não criar PDF export
- Não criar IA
- Não criar worker
- Não criar upload de arquivos
- Não criar novas tabelas

Endpoints esperados:

Schedules:
- POST /productions/:productionId/schedules
- GET /productions/:productionId/schedules
- GET /productions/:productionId/schedules/:scheduleId
- PATCH /productions/:productionId/schedules/:scheduleId
- DELETE /productions/:productionId/schedules/:scheduleId

Call Sheets:
- POST /productions/:productionId/call-sheets
- GET /productions/:productionId/call-sheets
- GET /productions/:productionId/call-sheets/:callSheetId
- PATCH /productions/:productionId/call-sheets/:callSheetId
- DELETE /productions/:productionId/call-sheets/:callSheetId

Permissões:
- SCHEDULE_READ
- SCHEDULE_WRITE
- CALL_SHEET_READ
- CALL_SHEET_WRITE

Depois de implementar, entregue:
1. Arquivos criados/alterados
2. Como testar com curl
3. Próximo passo recomendado
