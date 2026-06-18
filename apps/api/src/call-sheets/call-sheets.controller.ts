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
import { CallSheetsService } from "./call-sheets.service";
import { CreateCallSheetDto, UpdateCallSheetDto } from "./dto/call-sheet.dto";

@Controller("productions/:productionId/call-sheets")
export class CallSheetsController {
  constructor(private readonly callSheetsService: CallSheetsService) {}

  @Post()
  @RequirePermission(PermissionAction.CALLSHEET_WRITE)
  create(
    @Param("productionId") productionId: string,
    @Body() dto: CreateCallSheetDto,
  ) {
    return this.callSheetsService.create(productionId, dto);
  }

  @Get()
  @RequirePermission(PermissionAction.CALLSHEET_READ)
  findAll(@Param("productionId") productionId: string) {
    return this.callSheetsService.findAll(productionId);
  }

  @Get(":callSheetId")
  @RequirePermission(PermissionAction.CALLSHEET_READ)
  findOne(
    @Param("productionId") productionId: string,
    @Param("callSheetId") callSheetId: string,
  ) {
    return this.callSheetsService.findOne(productionId, callSheetId);
  }

  @Patch(":callSheetId")
  @RequirePermission(PermissionAction.CALLSHEET_WRITE)
  update(
    @Param("productionId") productionId: string,
    @Param("callSheetId") callSheetId: string,
    @Body() dto: UpdateCallSheetDto,
  ) {
    return this.callSheetsService.update(productionId, callSheetId, dto);
  }

  @Delete(":callSheetId")
  @RequirePermission(PermissionAction.CALLSHEET_WRITE)
  remove(
    @Param("productionId") productionId: string,
    @Param("callSheetId") callSheetId: string,
  ) {
    return this.callSheetsService.remove(productionId, callSheetId);
  }
}
