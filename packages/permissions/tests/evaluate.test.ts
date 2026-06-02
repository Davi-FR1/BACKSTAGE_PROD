import { describe, expect, it } from "vitest";
import {
  PermissionAction,
  evaluatePermission,
  type PermissionContext,
} from "../src";

const SCENE_A = "11111111-1111-4111-8111-111111111111";
const SCENE_B = "22222222-2222-4222-8222-222222222222";

function ctx(
  partial: PermissionContext,
): PermissionContext {
  return partial;
}

describe("Administração geral (Diretor / Produtor / Produtor Executivo)", () => {
  const adminContext = ctx({
    permissionTier: "PRODUCTION_ADMIN",
    permissionScope: "PRODUCTION_FULL",
    department: "PRODUCTION",
    roleSlug: "producer",
  });

  it("tem acesso total a recursos do MVP", () => {
    expect(
      evaluatePermission({
        context: adminContext,
        action: PermissionAction.SCRIPT_WRITE,
      }).allowed,
    ).toBe(true);

    expect(
      evaluatePermission({
        context: adminContext,
        action: PermissionAction.CALLSHEET_GENERATE,
      }).allowed,
    ).toBe(true);

    expect(
      evaluatePermission({
        context: adminContext,
        action: PermissionAction.MEMBER_WRITE,
      }).allowed,
    ).toBe(true);
  });

  it("produtor pode criar produção", () => {
    expect(
      evaluatePermission({
        context: adminContext,
        action: PermissionAction.PRODUCTION_CREATE,
      }).allowed,
    ).toBe(true);
  });
});

describe("Heads de departamento", () => {
  const artHead = ctx({
    permissionTier: "DEPARTMENT_HEAD",
    permissionScope: "DEPARTMENT_READ_ALL",
    department: "ART",
    roleSlug: "art_director",
  });

  const productionHead = ctx({
    permissionTier: "DEPARTMENT_HEAD",
    permissionScope: "DEPARTMENT_READ_ALL",
    department: "PRODUCTION",
    roleSlug: "production_director",
  });

  it("head lê roteiro de outra área", () => {
    expect(
      evaluatePermission({
        context: artHead,
        action: PermissionAction.SCRIPT_READ,
      }).allowed,
    ).toBe(true);
  });

  it("head não edita roteiro de outra área", () => {
    expect(
      evaluatePermission({
        context: artHead,
        action: PermissionAction.SCRIPT_WRITE,
      }).allowed,
    ).toBe(false);
  });

  it("head de produção edita cronograma", () => {
    expect(
      evaluatePermission({
        context: productionHead,
        action: PermissionAction.SCHEDULE_WRITE,
      }).allowed,
    ).toBe(true);
  });

  it("head não convida membros (somente admin)", () => {
    expect(
      evaluatePermission({
        context: productionHead,
        action: PermissionAction.MEMBER_WRITE,
      }).allowed,
    ).toBe(false);
  });
});

describe("Equipe técnica", () => {
  const costumeMember = ctx({
    permissionTier: "DEPARTMENT_MEMBER",
    permissionScope: "DEPARTMENT_ONLY",
    department: "WARDROBE",
    roleSlug: "costume",
  });

  const scriptSupervisor = ctx({
    permissionTier: "DEPARTMENT_MEMBER",
    permissionScope: "DEPARTMENT_ONLY",
    department: "DIRECTION",
    roleSlug: "script_supervisor",
  });

  it("figurinista não acessa roteiro", () => {
    expect(
      evaluatePermission({
        context: costumeMember,
        action: PermissionAction.SCRIPT_READ,
      }).allowed,
    ).toBe(false);
  });

  it("figurinista vê dados básicos da produção", () => {
    expect(
      evaluatePermission({
        context: costumeMember,
        action: PermissionAction.PRODUCTION_READ,
      }).allowed,
    ).toBe(true);
  });

  it("contra-regra edita cenas", () => {
    expect(
      evaluatePermission({
        context: scriptSupervisor,
        action: PermissionAction.SCENE_WRITE,
      }).allowed,
    ).toBe(true);
  });
});

describe("Elenco", () => {
  const actor = ctx({
    permissionTier: "CAST_LIMITED",
    permissionScope: "CAST_SELF",
    department: "CASTING",
    roleSlug: "actor",
  });

  it("ator lê cena atribuída", () => {
    expect(
      evaluatePermission({
        context: actor,
        action: PermissionAction.SCENE_READ,
        ownership: { sceneId: SCENE_A, assignedSceneIds: [SCENE_A, SCENE_B] },
      }).allowed,
    ).toBe(true);
  });

  it("ator não lê cena não atribuída", () => {
    expect(
      evaluatePermission({
        context: actor,
        action: PermissionAction.SCENE_READ,
        ownership: { sceneId: SCENE_B, assignedSceneIds: [SCENE_A] },
      }).allowed,
    ).toBe(false);
  });

  it("ator acessa cronograma quando convocado", () => {
    expect(
      evaluatePermission({
        context: actor,
        action: PermissionAction.SCHEDULE_READ,
        ownership: { isAssignedToSchedule: true },
      }).allowed,
    ).toBe(true);
  });

  it("ator não edita ordem do dia", () => {
    expect(
      evaluatePermission({
        context: actor,
        action: PermissionAction.CALLSHEET_WRITE,
        ownership: { isAssignedToCallSheet: true },
      }).allowed,
    ).toBe(false);
  });

  it("ator não cria produção", () => {
    expect(
      evaluatePermission({
        context: actor,
        action: PermissionAction.PRODUCTION_CREATE,
      }).allowed,
    ).toBe(false);
  });
});

describe("Criação de produção (PRD)", () => {
  it("diretor pode criar", () => {
    expect(
      evaluatePermission({
        context: ctx({
          permissionTier: "PRODUCTION_ADMIN",
          permissionScope: "PRODUCTION_FULL",
          department: "DIRECTION",
          roleSlug: "director",
        }),
        action: PermissionAction.PRODUCTION_CREATE,
      }).allowed,
    ).toBe(true);
  });

  it("figurinista não pode criar", () => {
    expect(
      evaluatePermission({
        context: ctx({
          permissionTier: "DEPARTMENT_MEMBER",
          permissionScope: "DEPARTMENT_ONLY",
          department: "WARDROBE",
          roleSlug: "costume",
        }),
        action: PermissionAction.PRODUCTION_CREATE,
      }).allowed,
    ).toBe(false);
  });
});
