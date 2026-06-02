import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import {
  evaluatePermission,
  type PermissionAction,
  type PermissionContext,
} from "@prod/permissions";
import type { Department } from "@prod/shared";
import { REQUIRE_PERMISSION_KEY } from "../decorators/require-permission.decorator";
import type { AuthUser } from "../../auth/auth.types";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class PermissionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const action = this.reflector.getAllAndOverride<PermissionAction>(
      REQUIRE_PERMISSION_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!action) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{
      user: AuthUser;
      params: Record<string, string>;
      permissionContext?: PermissionContext;
    }>();

    const user = request.user;
    const productionId = this.resolveProductionId(request.params);
    const permissionContext = await this.resolvePermissionContext(
      user,
      productionId,
    );

    const result = evaluatePermission({
      context: permissionContext,
      action,
    });

    if (!result.allowed) {
      throw new ForbiddenException(result.reason ?? "Acesso negado");
    }

    request.permissionContext = permissionContext;
    return true;
  }

  private resolveProductionId(params: Record<string, string>): string | undefined {
    return params.productionId ?? params.id;
  }

  private async resolvePermissionContext(
    user: AuthUser,
    productionId?: string,
  ): Promise<PermissionContext> {
    if (productionId) {
      const member = await this.prisma.db.productionMember.findUnique({
        where: {
          productionId_userId: {
            productionId,
            userId: user.id,
          },
        },
        include: { role: true },
      });

      if (!member) {
        throw new ForbiddenException("Você não é membro desta produção");
      }

      return {
        permissionTier: member.role.tier,
        permissionScope: member.role.scope,
        department: member.department,
        roleSlug: member.role.slug,
      };
    }

    if (!user.devRoleSlug) {
      throw new ForbiddenException(
        "Informe roleSlug no mock-login para ações fora de uma produção",
      );
    }

    const role = await this.prisma.db.role.findUnique({
      where: { slug: user.devRoleSlug },
    });

    if (!role) {
      throw new ForbiddenException("Cargo dev inválido");
    }

    return {
      permissionTier: role.tier,
      permissionScope: role.scope,
      department: role.defaultDepartment ?? ("PRODUCTION" as Department),
      roleSlug: role.slug,
    };
  }
}
