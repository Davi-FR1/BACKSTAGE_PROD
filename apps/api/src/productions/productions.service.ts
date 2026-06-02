import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { BACKSTAGE_ORG_ID } from "@prod/shared";
import type { AuthUser } from "../auth/auth.types";
import { PrismaService } from "../prisma/prisma.service";
import { CreateProductionDto, UpdateProductionDto } from "./dto/production.dto";

@Injectable()
export class ProductionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllForUser(userId: string) {
    return this.prisma.db.production.findMany({
      where: {
        members: {
          some: { userId },
        },
      },
      orderBy: { updatedAt: "desc" },
    });
  }

  async findById(id: string) {
    const production = await this.prisma.db.production.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        _count: {
          select: { members: true, scenes: true, scripts: true },
        },
      },
    });

    if (!production) {
      throw new NotFoundException("Produção não encontrada");
    }

    return production;
  }

  async create(user: AuthUser, dto: CreateProductionDto) {
    const production = await this.prisma.db.production.create({
      data: {
        organizationId: BACKSTAGE_ORG_ID,
        name: dto.name,
        type: dto.type,
        productionCompany: dto.productionCompany,
        synopsis: dto.synopsis,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        expectedEndDate: dto.expectedEndDate
          ? new Date(dto.expectedEndDate)
          : undefined,
        createdById: user.id,
      },
    });

    if (user.devRoleSlug) {
      const role = await this.prisma.db.role.findUnique({
        where: { slug: user.devRoleSlug },
      });

      if (role?.defaultDepartment) {
        await this.prisma.db.productionMember.create({
          data: {
            productionId: production.id,
            userId: user.id,
            roleId: role.id,
            department: role.defaultDepartment,
          },
        });
      }
    }

    return this.findById(production.id);
  }

  async update(id: string, dto: UpdateProductionDto) {
    await this.ensureExists(id);

    return this.prisma.db.production.update({
      where: { id },
      data: {
        name: dto.name,
        type: dto.type,
        productionCompany: dto.productionCompany,
        synopsis: dto.synopsis,
        status: dto.status,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        expectedEndDate: dto.expectedEndDate
          ? new Date(dto.expectedEndDate)
          : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.db.production.delete({ where: { id } });
    return { deleted: true };
  }

  async ensureMember(productionId: string, userId: string) {
    const member = await this.prisma.db.productionMember.findUnique({
      where: {
        productionId_userId: { productionId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException("Você não é membro desta produção");
    }
  }

  private async ensureExists(id: string) {
    const exists = await this.prisma.db.production.count({ where: { id } });
    if (!exists) {
      throw new NotFoundException("Produção não encontrada");
    }
  }
}
