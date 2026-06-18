import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateCallSheetDto, UpdateCallSheetDto } from "./dto/call-sheet.dto";

@Injectable()
export class CallSheetsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(productionId: string, dto: CreateCallSheetDto) {
    await this.ensureProductionExists(productionId);

    if (dto.items?.length) {
      await this.ensureItemsScenesBelongToProduction(productionId, dto.items);
    }

    return this.prisma.db.callSheet.create({
      data: {
        productionId,
        date: new Date(dto.date),
        title: dto.title,
        generalCallTime: dto.generalCallTime,
        items: (dto.items ?? []) as any,
        generatedFromSchedule: dto.generatedFromSchedule ?? false,
      },
    });
  }

  async findAll(productionId: string) {
    await this.ensureProductionExists(productionId);

    return this.prisma.db.callSheet.findMany({
      where: {
        productionId,
      },
      orderBy: {
        date: "asc",
      },
    });
  }

  async findOne(productionId: string, callSheetId: string) {
    const callSheet = await this.prisma.db.callSheet.findFirst({
      where: {
        id: callSheetId,
        productionId,
      },
    });

    if (!callSheet) {
      throw new NotFoundException("Ordem do dia não encontrada");
    }

    return callSheet;
  }

  async update(
    productionId: string,
    callSheetId: string,
    dto: UpdateCallSheetDto,
  ) {
    await this.findOne(productionId, callSheetId);

    if (dto.items?.length) {
      await this.ensureItemsScenesBelongToProduction(productionId, dto.items);
    }

    return this.prisma.db.callSheet.update({
      where: {
        id: callSheetId,
      },
      data: {
        date: dto.date ? new Date(dto.date) : undefined,
        title: dto.title,
        generalCallTime: dto.generalCallTime,
        items: dto.items === undefined ? undefined : (dto.items as any),
        generatedFromSchedule: dto.generatedFromSchedule,
      },
    });
  }

  async remove(productionId: string, callSheetId: string) {
    await this.findOne(productionId, callSheetId);

    await this.prisma.db.callSheet.delete({
      where: {
        id: callSheetId,
      },
    });

    return {
      deleted: true,
      id: callSheetId,
    };
  }

  private async ensureProductionExists(productionId: string) {
    const production = await this.prisma.db.production.findUnique({
      where: {
        id: productionId,
      },
      select: {
        id: true,
      },
    });

    if (!production) {
      throw new NotFoundException("Produção não encontrada");
    }

    return production;
  }

  private async ensureItemsScenesBelongToProduction(
    productionId: string,
    items: Array<{ sceneId?: string }>,
  ) {
    const sceneIds = items
      .map((item) => item.sceneId)
      .filter((sceneId): sceneId is string => Boolean(sceneId));

    if (sceneIds.length === 0) {
      return;
    }

    const scenes = await this.prisma.db.scene.findMany({
      where: {
        id: {
          in: sceneIds,
        },
        productionId,
      },
      select: {
        id: true,
      },
    });

    const foundSceneIds = new Set(scenes.map((scene) => scene.id));

    const missingSceneId = sceneIds.find((sceneId) => !foundSceneIds.has(sceneId));

    if (missingSceneId) {
      throw new NotFoundException(
        `Cena ${missingSceneId} não encontrada nesta produção`,
      );
    }
  }
}
