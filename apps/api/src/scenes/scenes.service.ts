import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import type { Prisma, Scene } from "@prod/db";
import { PrismaService } from "../prisma/prisma.service";
import { CreateSceneDto, UpdateSceneDto } from "./dto/scene.dto";

@Injectable()
export class ScenesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(productionId: string, dto: CreateSceneDto): Promise<Scene> {
    await this.ensureProductionExists(productionId);

    if (dto.scriptId) {
      await this.ensureScriptInProduction(productionId, dto.scriptId);
    }

    try {
      return await this.prisma.db.scene.create({
        data: {
          productionId,
          scriptId: dto.scriptId,
          sceneNumber: dto.sceneNumber,
          description: dto.description,
          locationText: dto.locationText,
          intExt: dto.intExt,
          dayNight: dto.dayNight,
          characters: (dto.characters ?? []) as unknown as Prisma.InputJsonValue,
          sortOrder: dto.sortOrder ?? 0,
        },
      });
    } catch (error) {
      this.handleUniqueViolation(error, dto.sceneNumber);
      throw error;
    }
  }

  async findAll(productionId: string): Promise<Scene[]> {
    await this.ensureProductionExists(productionId);

    return this.prisma.db.scene.findMany({
      where: { productionId },
      orderBy: [{ sortOrder: "asc" }, { sceneNumber: "asc" }],
    });
  }

  async findOne(productionId: string, sceneId: string): Promise<Scene> {
    return this.ensureSceneInProduction(productionId, sceneId);
  }

  async update(
    productionId: string,
    sceneId: string,
    dto: UpdateSceneDto,
  ): Promise<Scene> {
    await this.ensureSceneInProduction(productionId, sceneId);

    if (dto.scriptId) {
      await this.ensureScriptInProduction(productionId, dto.scriptId);
    }

    try {
      return await this.prisma.db.scene.update({
        where: { id: sceneId },
        data: {
          sceneNumber: dto.sceneNumber,
          scriptId: dto.scriptId,
          description: dto.description,
          locationText: dto.locationText,
          intExt: dto.intExt,
          dayNight: dto.dayNight,
          characters: dto.characters as unknown as Prisma.InputJsonValue | undefined,
          sortOrder: dto.sortOrder,
        },
      });
    } catch (error) {
      if (dto.sceneNumber) {
        this.handleUniqueViolation(error, dto.sceneNumber);
      }
      throw error;
    }
  }

  async remove(productionId: string, sceneId: string) {
    await this.ensureSceneInProduction(productionId, sceneId);

    await this.prisma.db.scene.delete({ where: { id: sceneId } });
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
  }

  private async ensureSceneInProduction(
    productionId: string,
    sceneId: string,
  ) {
    const scene = await this.prisma.db.scene.findFirst({
      where: { id: sceneId, productionId },
    });

    if (!scene) {
      throw new NotFoundException("Cena não encontrada nesta produção");
    }

    return scene;
  }

  private handleUniqueViolation(error: unknown, sceneNumber: string): void {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === "P2002"
    ) {
      throw new ConflictException(
        `Cena '${sceneNumber}' já existe nesta produção`,
      );
    }
  }
}
