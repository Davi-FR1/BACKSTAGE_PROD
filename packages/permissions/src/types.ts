import type { Department, PermissionScope, PermissionTier } from "@prod/shared";
import type { PermissionAction } from "./actions";

export interface PermissionContext {
  permissionTier: PermissionTier;
  permissionScope: PermissionScope;
  department: Department;
  /** Slug do cargo (ex.: script_supervisor) para exceções pontuais */
  roleSlug?: string;
}

export interface PermissionOwnership {
  /** Cena alvo da ação (elenco) */
  sceneId?: string;
  /** Cenas atribuídas ao membro (elenco) */
  assignedSceneIds?: string[];
  /** Membro convocado no evento de cronograma */
  isAssignedToSchedule?: boolean;
  /** Membro convocado na ordem do dia */
  isAssignedToCallSheet?: boolean;
}

export interface EvaluatePermissionInput {
  context: PermissionContext;
  action: PermissionAction;
  /** Departamento dono do recurso; inferido pela action se omitido */
  resourceDepartment?: Department;
  ownership?: PermissionOwnership;
}

export interface PermissionResult {
  allowed: boolean;
  reason?: string;
}

export type PermissionMatrixEntry = {
  action: PermissionAction;
  resourceDepartment?: Department;
  ownership?: PermissionOwnership;
  expected: boolean;
  label: string;
};
