import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import {
  AddProductionMemberDto,
  UpdateProductionMemberDto,
} from "./dto/production-member.dto";

@Injectable()
export class ProductionMembersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(productionId: string) {
    await this.ensureProductionExists(productionId);

    return this.prisma.db.productionMember.findMany({
      where: { productionId },
      include: {
        user: {
          select: { id: true, name: true, email: true, avatarUrl: true },
        },
        role: {
          select: {
            id: true,
            slug: true,
            name: true,
            tier: true,
            scope: true,
            defaultDepartment: true,
          },
        },
      },
      orderBy: { joinedAt: "asc" },
    });
  }

  async add(productionId: string, dto: AddProductionMemberDto) {
    await this.ensureProductionExists(productionId);

    const role = await this.prisma.db.role.findUnique({
      where: { slug: dto.roleSlug },
    });

    if (!role) {
      throw new NotFoundException(`Cargo '${dto.roleSlug}' não encontrado`);
    }

    const existing = await this.prisma.db.productionMember.findUnique({
      where: {
        productionId_userId: {
          productionId,
          userId: dto.userId,
        },
      },
    });

    if (existing) {
      throw new ConflictException("Usuário já é membro desta produção");
    }

    const user = await this.prisma.db.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException("Usuário não encontrado");
    }

    return this.prisma.db.productionMember.create({
      data: {
        productionId,
        userId: dto.userId,
        roleId: role.id,
        department: dto.department,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, avatarUrl: true },
        },
        role: true,
      },
    });
  }

  async update(
    productionId: string,
    memberId: string,
    dto: UpdateProductionMemberDto,
  ) {
    await this.ensureMember(productionId, memberId);

    const role = await this.prisma.db.role.findUnique({
      where: { slug: dto.roleSlug },
    });

    if (!role) {
      throw new NotFoundException(`Cargo '${dto.roleSlug}' não encontrado`);
    }

    return this.prisma.db.productionMember.update({
      where: { id: memberId },
      data: {
        roleId: role.id,
        department: dto.department,
      },
      include: {
        user: {
          select: { id: true, name: true, email: true, avatarUrl: true },
        },
        role: true,
      },
    });
  }

  async remove(productionId: string, memberId: string) {
    await this.ensureMember(productionId, memberId);

    await this.prisma.db.productionMember.delete({
      where: { id: memberId },
    });

    return { deleted: true };
  }

  private async ensureProductionExists(productionId: string) {
    const count = await this.prisma.db.production.count({
      where: { id: productionId },
    });

    if (!count) {
      throw new NotFoundException("Produção não encontrada");
    }
  }

  private async ensureMember(productionId: string, memberId: string) {
    const member = await this.prisma.db.productionMember.findFirst({
      where: { id: memberId, productionId },
    });

    if (!member) {
      throw new NotFoundException("Membro não encontrado nesta produção");
    }
  }
}
