import { PRODUCTION_CREATOR_ROLE_SLUGS, type Department } from "@prod/shared";
import {
  isReadAction,
  isWriteAction,
  PermissionAction,
} from "./actions";
import {
  CAST_ALLOWED_ACTIONS,
  PRODUCTION_ADMIN_ONLY_ACTIONS,
  resolveResourceDepartment,
  SCRIPT_SCENE_WRITE_ROLE_SLUGS,
} from "./resource-departments";
import type {
  EvaluatePermissionInput,
  PermissionContext,
  PermissionOwnership,
  PermissionResult,
} from "./types";

function allow(reason?: string): PermissionResult {
  return { allowed: true, reason };
}

function deny(reason: string): PermissionResult {
  return { allowed: false, reason };
}

function hasScriptSceneWriteException(context: PermissionContext): boolean {
  return (
    context.roleSlug !== undefined &&
    (SCRIPT_SCENE_WRITE_ROLE_SLUGS as readonly string[]).includes(
      context.roleSlug,
    )
  );
}

function isProductionCreator(context: PermissionContext): boolean {
  return (
    context.roleSlug !== undefined &&
    (PRODUCTION_CREATOR_ROLE_SLUGS as readonly string[]).includes(
      context.roleSlug,
    )
  );
}

function evaluateCastSelf(
  action: PermissionAction,
  ownership?: PermissionOwnership,
): PermissionResult {
  if (!CAST_ALLOWED_ACTIONS.includes(action)) {
    return deny("Elenco não tem acesso a este recurso");
  }

  switch (action) {
    case PermissionAction.PRODUCTION_READ:
      return allow("Elenco pode ver dados básicos da produção");

    case PermissionAction.SCENE_READ: {
      const sceneId = ownership?.sceneId;
      const assigned = ownership?.assignedSceneIds ?? [];
      if (sceneId && assigned.includes(sceneId)) {
        return allow("Elenco acessa apenas cenas atribuídas");
      }
      return deny("Cena não atribuída ao elenco");
    }

    case PermissionAction.SCHEDULE_READ:
      if (ownership?.isAssignedToSchedule) {
        return allow("Elenco acessa cronograma dos dias convocados");
      }
      return deny("Elenco não convocado neste evento");

    case PermissionAction.CALLSHEET_READ:
      if (ownership?.isAssignedToCallSheet) {
        return allow("Elenco acessa ordens do dia em que está convocado");
      }
      return deny("Elenco não convocado nesta ordem do dia");

    default:
      return deny("Ação não permitida para elenco");
  }
}

function evaluateDepartmentReadAll(
  context: PermissionContext,
  action: PermissionAction,
  resourceDepartment?: Department,
): PermissionResult {
  if (PRODUCTION_ADMIN_ONLY_ACTIONS.includes(action)) {
    return deny("Somente administração geral pode alterar produção e membros");
  }

  if (action === PermissionAction.PRODUCTION_CREATE) {
    return isProductionCreator(context)
      ? allow("Cargo autorizado a criar produção")
      : deny("Cargo não autorizado a criar produção");
  }

  if (action === PermissionAction.MEMBER_READ) {
    return allow("Head pode listar membros da produção");
  }

  if (isReadAction(action)) {
    return allow("Head tem leitura cross-departamento");
  }

  if (!isWriteAction(action)) {
    return deny("Ação desconhecida");
  }

  if (!resourceDepartment) {
    return deny("Recurso sem departamento definido");
  }

  if (resourceDepartment === context.department) {
    return allow("Head edita recursos da própria área");
  }

  if (
    resourceDepartment === "DIRECTION" &&
    hasScriptSceneWriteException(context)
  ) {
    return allow("Exceção: contra-regra edita roteiro/cenas");
  }

  return deny("Head só edita recursos da própria área");
}

function evaluateDepartmentOnly(
  context: PermissionContext,
  action: PermissionAction,
  resourceDepartment?: Department,
): PermissionResult {
  if (
    action === PermissionAction.PRODUCTION_CREATE &&
    isProductionCreator(context)
  ) {
    return allow("Cargo autorizado a criar produção");
  }

  if (action === PermissionAction.PRODUCTION_READ) {
    return allow("Membro pode ver dados básicos da produção");
  }

  if (
    action === PermissionAction.MEMBER_READ ||
    PRODUCTION_ADMIN_ONLY_ACTIONS.includes(action) ||
    action === PermissionAction.PRODUCTION_CREATE
  ) {
    return deny("Ação restrita à administração geral");
  }

  if (!resourceDepartment) {
    return deny("Recurso sem departamento definido");
  }

  const scriptSceneAction =
    action === PermissionAction.SCRIPT_READ ||
    action === PermissionAction.SCRIPT_WRITE ||
    action === PermissionAction.SCENE_READ ||
    action === PermissionAction.SCENE_WRITE;

  if (
    scriptSceneAction &&
    hasScriptSceneWriteException(context) &&
    resourceDepartment === "DIRECTION"
  ) {
    return isWriteAction(action)
      ? allow("Exceção: contra-regra edita roteiro/cenas")
      : allow("Exceção: contra-regra lê roteiro/cenas");
  }

  if (resourceDepartment !== context.department) {
    return deny("Membro acessa apenas a própria área");
  }

  return allow("Membro acessa recursos da própria área");
}

function evaluateProductionFull(
  context: PermissionContext,
  action: PermissionAction,
): PermissionResult {
  if (action === PermissionAction.PRODUCTION_CREATE) {
    return isProductionCreator(context)
      ? allow("Administração geral autorizada a criar produção")
      : deny("Cargo não autorizado a criar produção");
  }

  return allow("Administração geral tem acesso total");
}

/**
 * Avalia se um membro pode executar uma ação no MVP.
 *
 * @example
 * evaluatePermission({
 *   context: { permissionTier: "PRODUCTION_ADMIN", permissionScope: "PRODUCTION_FULL", department: "PRODUCTION", roleSlug: "producer" },
 *   action: "script:write",
 * });
 */
export function evaluatePermission(
  input: EvaluatePermissionInput,
): PermissionResult {
  const { context, action, ownership } = input;
  const resourceDepartment = resolveResourceDepartment(
    action,
    input.resourceDepartment,
  );

  switch (context.permissionScope) {
    case "PRODUCTION_FULL":
      return evaluateProductionFull(context, action);

    case "CAST_SELF":
      return evaluateCastSelf(action, ownership);

    case "DEPARTMENT_READ_ALL":
      return evaluateDepartmentReadAll(context, action, resourceDepartment);

    case "DEPARTMENT_ONLY":
      return evaluateDepartmentOnly(context, action, resourceDepartment);

    default:
      return deny("Escopo de permissão desconhecido");
  }
}

export function canPerformPermission(input: EvaluatePermissionInput): boolean {
  return evaluatePermission(input).allowed;
}
