import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { PermissionAction } from "@prod/permissions";
import { RequirePermission } from "../common/decorators/require-permission.decorator";
import { CreateScheduleDto, UpdateScheduleDto } from "./dto/schedule.dto";
import { SchedulesService } from "./schedules.service";

@Controller("productions/:productionId/schedules")
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Post()
  @RequirePermission(PermissionAction.SCHEDULE_WRITE)
  create(
    @Param("productionId") productionId: string,
    @Body() dto: CreateScheduleDto,
  ) {
    return this.schedulesService.create(productionId, dto);
  }

  @Get()
  @RequirePermission(PermissionAction.SCHEDULE_READ)
  findAll(@Param("productionId") productionId: string) {
    return this.schedulesService.findAll(productionId);
  }

  @Get(":scheduleId")
  @RequirePermission(PermissionAction.SCHEDULE_READ)
  findOne(
    @Param("productionId") productionId: string,
    @Param("scheduleId") scheduleId: string,
  ) {
    return this.schedulesService.findOne(productionId, scheduleId);
  }

  @Patch(":scheduleId")
  @RequirePermission(PermissionAction.SCHEDULE_WRITE)
  update(
    @Param("productionId") productionId: string,
    @Param("scheduleId") scheduleId: string,
    @Body() dto: UpdateScheduleDto,
  ) {
    return this.schedulesService.update(productionId, scheduleId, dto);
  }

  @Delete(":scheduleId")
  @RequirePermission(PermissionAction.SCHEDULE_WRITE)
  remove(
    @Param("productionId") productionId: string,
    @Param("scheduleId") scheduleId: string,
  ) {
    return this.schedulesService.remove(productionId, scheduleId);
  }
}
