import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import type { AuthUser } from "../auth/auth.types";
import { PrismaService } from "../prisma/prisma.service";
import { CreateScriptDto } from "./dto/script.dto";

@Injectable()
export class ScriptsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    productionId: string,
    user: AuthUser,
    dto: CreateScriptDto,
  ) {
    await this.ensureProductionExists(productionId);

    try {
      return await this.prisma.db.script.create({
        data: {
          productionId,
          versionLabel: dto.versionLabel,
          revisionLabel: dto.revisionLabel,
          fileUrl: dto.fileUrl,
          notes: dto.notes,
          uploadedById: user.id,
        },
        include: this.defaultInclude(),
      });
    } catch (error) {
      this.handleUniqueViolation(error, dto.versionLabel);
      throw error;
    }
  }

  async findAll(productionId: string) {
    await this.ensureProductionExists(productionId);

    return this.prisma.db.script.findMany({
      where: { productionId },
      include: this.defaultInclude(),
      orderBy: { createdAt: "desc" },
    });
  }

  async findActive(productionId: string) {
    await this.ensureProductionExists(productionId);

    const script = await this.prisma.db.script.findFirst({
      where: { productionId, isActive: true },
      include: this.defaultInclude(),
    });

    if (!script) {
      throw new NotFoundException(
        "Nenhuma versão de roteiro ativa nesta produção",
      );
    }

    return script;
  }

  async activate(productionId: string, scriptId: string) {
    await this.ensureScriptInProduction(productionId, scriptId);

    return this.prisma.db.$transaction(async (tx) => {
      await tx.script.updateMany({
        where: { productionId, isActive: true },
        data: { isActive: false },
      });

      return tx.script.update({
        where: { id: scriptId },
        data: { isActive: true },
        include: this.defaultInclude(),
      });
    });
  }

  private defaultInclude() {
    return {
      uploadedBy: {
        select: { id: true, name: true, email: true },
      },
    };
  }

  private async ensureProductionExists(productionId: string) {
    const count = await this.prisma.db.production.count({
      where: { id: productionId },
    });

    if (!count) {
      throw new NotFoundException("Produção não encontrada");
    }
  }

  private async ensureScriptInProduction(
    productionId: string,
    scriptId: string,
  ) {
    const script = await this.prisma.db.script.findFirst({
      where: { id: scriptId, productionId },
    });

    if (!script) {
      throw new NotFoundException("Roteiro não encontrado nesta produção");
    }

    return script;
  }

  private handleUniqueViolation(error: unknown, versionLabel: string): void {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new ConflictException(
        `Versão '${versionLabel}' já existe nesta produção`,
      );
    }
  }
}
