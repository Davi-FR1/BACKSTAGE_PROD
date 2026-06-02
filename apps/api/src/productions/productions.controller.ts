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
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { RequirePermission } from "../common/decorators/require-permission.decorator";
import { PermissionGuard } from "../common/guards/permission.guard";
import type { AuthUser } from "../auth/auth.types";
import { CreateProductionDto, UpdateProductionDto } from "./dto/production.dto";
import { ProductionsService } from "./productions.service";

@Controller("productions")
@UseGuards(PermissionGuard)
export class ProductionsController {
  constructor(private readonly productionsService: ProductionsService) {}

  @Get()
  @RequirePermission(PermissionAction.PRODUCTION_READ)
  findAll(@CurrentUser() user: AuthUser) {
    return this.productionsService.findAllForUser(user.id);
  }

  @Post()
  @RequirePermission(PermissionAction.PRODUCTION_CREATE)
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateProductionDto) {
    return this.productionsService.create(user, dto);
  }

  @Get(":id")
  @RequirePermission(PermissionAction.PRODUCTION_READ)
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.productionsService.findById(id);
  }

  @Patch(":id")
  @RequirePermission(PermissionAction.PRODUCTION_UPDATE)
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateProductionDto,
  ) {
    return this.productionsService.update(id, dto);
  }

  @Delete(":id")
  @RequirePermission(PermissionAction.PRODUCTION_DELETE)
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.productionsService.remove(id);
  }
}
