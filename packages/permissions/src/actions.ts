/**
 * Ações de permissão do MVP.
 * Expanda por módulo conforme novas migrações (V1.1+).
 */
export const PermissionAction = {
  PRODUCTION_READ: "production:read",
  PRODUCTION_CREATE: "production:create",
  PRODUCTION_UPDATE: "production:update",
  PRODUCTION_DELETE: "production:delete",
  MEMBER_READ: "member:read",
  MEMBER_WRITE: "member:write",
  SCRIPT_READ: "script:read",
  SCRIPT_WRITE: "script:write",
  SCENE_READ: "scene:read",
  SCENE_WRITE: "scene:write",
  SCHEDULE_READ: "schedule:read",
  SCHEDULE_WRITE: "schedule:write",
  CALLSHEET_READ: "callsheet:read",
  CALLSHEET_WRITE: "callsheet:write",
  CALLSHEET_GENERATE: "callsheet:generate",
} as const;

export type PermissionAction =
  (typeof PermissionAction)[keyof typeof PermissionAction];

export const PERMISSION_ACTIONS = Object.values(PermissionAction);

export function isReadAction(action: PermissionAction): boolean {
  return action.endsWith(":read");
}

export function isWriteAction(action: PermissionAction): boolean {
  return (
    action.endsWith(":write") ||
    action.endsWith(":create") ||
    action.endsWith(":update") ||
    action.endsWith(":delete") ||
    action.endsWith(":generate")
  );
}
