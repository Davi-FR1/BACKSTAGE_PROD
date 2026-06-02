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
import {
  AddProductionMemberDto,
  UpdateProductionMemberDto,
} from "./dto/production-member.dto";
import { ProductionMembersService } from "./production-members.service";

@Controller("productions/:productionId/members")
@UseGuards(PermissionGuard)
export class ProductionMembersController {
  constructor(
    private readonly productionMembersService: ProductionMembersService,
  ) {}

  @Get()
  @RequirePermission(PermissionAction.MEMBER_READ)
  findAll(@Param("productionId", ParseUUIDPipe) productionId: string) {
    return this.productionMembersService.findAll(productionId);
  }

  @Post()
  @RequirePermission(PermissionAction.MEMBER_WRITE)
  add(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Body() dto: AddProductionMemberDto,
  ) {
    return this.productionMembersService.add(productionId, dto);
  }

  @Patch(":memberId")
  @RequirePermission(PermissionAction.MEMBER_WRITE)
  update(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("memberId", ParseUUIDPipe) memberId: string,
    @Body() dto: UpdateProductionMemberDto,
  ) {
    return this.productionMembersService.update(productionId, memberId, dto);
  }

  @Delete(":memberId")
  @RequirePermission(PermissionAction.MEMBER_WRITE)
  remove(
    @Param("productionId", ParseUUIDPipe) productionId: string,
    @Param("memberId", ParseUUIDPipe) memberId: string,
  ) {
    return this.productionMembersService.remove(productionId, memberId);
  }
}
