import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateScheduleDto, UpdateScheduleDto } from "./dto/schedule.dto";

@Injectable()
export class SchedulesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(productionId: string, dto: CreateScheduleDto) {
    await this.ensureProductionExists(productionId);

    if (dto.sceneId) {
      await this.ensureSceneBelongsToProduction(productionId, dto.sceneId);
    }

    if (dto.endsAt && new Date(dto.endsAt) < new Date(dto.startsAt)) {
      throw new ConflictException("A data final não pode ser anterior à data inicial");
    }

    return this.prisma.db.schedule.create({
      data: {
        productionId,
        type: dto.type,
        title: dto.title,
        startsAt: new Date(dto.startsAt),
        endsAt: dto.endsAt ? new Date(dto.endsAt) : null,
        locationText: dto.locationText,
        sceneId: dto.sceneId,
        notes: dto.notes,
      },
      include: {
        scene: true,
      },
    });
  }

  async findAll(productionId: string) {
    await this.ensureProductionExists(productionId);

    return this.prisma.db.schedule.findMany({
      where: {
        productionId,
      },
      orderBy: {
        startsAt: "asc",
      },
      include: {
        scene: true,
      },
    });
  }

  async findOne(productionId: string, scheduleId: string) {
    const schedule = await this.prisma.db.schedule.findFirst({
      where: {
        id: scheduleId,
        productionId,
      },
      include: {
        scene: true,
      },
    });

    if (!schedule) {
      throw new NotFoundException("Evento de cronograma não encontrado");
    }

    return schedule;
  }

  async update(
    productionId: string,
    scheduleId: string,
    dto: UpdateScheduleDto,
  ) {
    await this.findOne(productionId, scheduleId);

    if (dto.sceneId) {
      await this.ensureSceneBelongsToProduction(productionId, dto.sceneId);
    }

    if (dto.startsAt && dto.endsAt && new Date(dto.endsAt) < new Date(dto.startsAt)) {
      throw new ConflictException("A data final não pode ser anterior à data inicial");
    }

    return this.prisma.db.schedule.update({
      where: {
        id: scheduleId,
      },
      data: {
        type: dto.type,
        title: dto.title,
        startsAt: dto.startsAt ? new Date(dto.startsAt) : undefined,
        endsAt:
          dto.endsAt === null
            ? null
            : dto.endsAt
              ? new Date(dto.endsAt)
              : undefined,
        locationText: dto.locationText,
        sceneId: dto.sceneId,
        notes: dto.notes,
      },
      include: {
        scene: true,
      },
    });
  }

  async remove(productionId: string, scheduleId: string) {
    await this.findOne(productionId, scheduleId);

    await this.prisma.db.schedule.delete({
      where: {
        id: scheduleId,
      },
    });

    return {
      deleted: true,
      id: scheduleId,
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

  private async ensureSceneBelongsToProduction(
    productionId: string,
    sceneId: string,
  ) {
    const scene = await this.prisma.db.scene.findFirst({
      where: {
        id: sceneId,
        productionId,
      },
      select: {
        id: true,
      },
    });

    if (!scene) {
      throw new NotFoundException("Cena não encontrada nesta produção");
    }

    return scene;
  }
}
