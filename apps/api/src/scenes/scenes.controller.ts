import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { PermissionAction } from "@prod/permissions";
import { RequirePermission } from "../common/decorators/require-permission.decorator";
import { PermissionGuard } from "../common/guards/permission.guard";
import { CreateSceneDto, UpdateSceneDto } from "./dto/scene.dto";
import { ScenesService } from "./scenes.service";

@Controller("productions/:productionId/scenes")
@UseGuards(PermissionGuard)
export class ScenesController {
  constructor(private readonly scenesService: ScenesService) {}

  @Post()
  @RequirePermission(PermissionAction.SCENE_WRITE)
  create(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Body() dto: CreateSceneDto,
  ) {
    return this.scenesService.create(productionId, dto);
  }

  @Get()
  @RequirePermission(PermissionAction.SCENE_READ)
  findAll(@Param("productionId", ParseUUIDPipe) productionId: string) {
    return this.scenesService.findAll(productionId);
  }

  @Get(":sceneId")
  @RequirePermission(PermissionAction.SCENE_READ)
  findOne(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("sceneId", ParseUUIDPipe) sceneId: string,
  ) {
    return this.scenesService.findOne(productionId, sceneId);
  }

  @Patch(":sceneId")
  @RequirePermission(PermissionAction.SCENE_WRITE)
  update(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("sceneId", ParseUUIDPipe) sceneId: string,
    @Body() dto: UpdateSceneDto,
  ) {
    return this.scenesService.update(productionId, sceneId, dto);
  }

  @Delete(":sceneId")
  @RequirePermission(PermissionAction.SCENE_WRITE)
  remove(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("sceneId", ParseUUIDPipe) sceneId: string,
  ) {
    return this.scenesService.remove(productionId, sceneId);
  }
}
