import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { PermissionAction } from "@prod/permissions";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { RequirePermission } from "../common/decorators/require-permission.decorator";
import { PermissionGuard } from "../common/guards/permission.guard";
import type { AuthUser } from "../auth/auth.types";
import { CreateScriptDto } from "./dto/script.dto";
import { ScriptsService } from "./scripts.service";

@Controller("productions/:productionId/scripts")
@UseGuards(PermissionGuard)
export class ScriptsController {
  constructor(private readonly scriptsService: ScriptsService) {}

  @Post()
  @RequirePermission(PermissionAction.SCRIPT_WRITE)
  create(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: CreateScriptDto,
  ) {
    return this.scriptsService.create(productionId, user, dto);
  }

  @Get()
  @RequirePermission(PermissionAction.SCRIPT_READ)
  findAll(@Param("productionId", ParseUUIDPipe) productionId: string) {
    return this.scriptsService.findAll(productionId);
  }

  @Get("active")
  @RequirePermission(PermissionAction.SCRIPT_READ)
  findActive(@Param("productionId", ParseUUIDPipe) productionId: string) {
    return this.scriptsService.findActive(productionId);
  }

  @Patch(":scriptId/activate")
  @RequirePermission(PermissionAction.SCRIPT_WRITE)
  activate(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("scriptId", ParseUUIDPipe) scriptId: string,
  ) {
    return this.scriptsService.activate(productionId, scriptId);
  }
}
