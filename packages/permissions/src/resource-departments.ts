import type { Department } from "@prod/shared";
import type { PermissionAction } from "./actions";
import { PermissionAction as Actions } from "./actions";

/** Departamento padrão associado a cada recurso do MVP */
export const DEFAULT_RESOURCE_DEPARTMENTS: Partial<
  Record<PermissionAction, Department>
> = {
  [Actions.SCRIPT_READ]: "DIRECTION",
  [Actions.SCRIPT_WRITE]: "DIRECTION",
  [Actions.SCENE_READ]: "DIRECTION",
  [Actions.SCENE_WRITE]: "DIRECTION",
  [Actions.SCHEDULE_READ]: "PRODUCTION",
  [Actions.SCHEDULE_WRITE]: "PRODUCTION",
  [Actions.CALLSHEET_READ]: "PRODUCTION",
  [Actions.CALLSHEET_WRITE]: "PRODUCTION",
  [Actions.CALLSHEET_GENERATE]: "PRODUCTION",
  [Actions.MEMBER_READ]: "PRODUCTION",
  [Actions.MEMBER_WRITE]: "PRODUCTION",
};

export function resolveResourceDepartment(
  action: PermissionAction,
  explicit?: Department,
): Department | undefined {
  return explicit ?? DEFAULT_RESOURCE_DEPARTMENTS[action];
}

/** Cargos com exceção de escrita em roteiro/cenas (PRD: contra-regra) */
export const SCRIPT_SCENE_WRITE_ROLE_SLUGS = ["script_supervisor"] as const;

/** Apenas administração geral pode mutar produção e membros */
export const PRODUCTION_ADMIN_ONLY_ACTIONS: PermissionAction[] = [
  Actions.PRODUCTION_UPDATE,
  Actions.PRODUCTION_DELETE,
  Actions.MEMBER_WRITE,
];

/** Elenco: ações permitidas quando há ownership */
export const CAST_ALLOWED_ACTIONS: PermissionAction[] = [
  Actions.PRODUCTION_READ,
  Actions.SCENE_READ,
  Actions.SCHEDULE_READ,
  Actions.CALLSHEET_READ,
];
