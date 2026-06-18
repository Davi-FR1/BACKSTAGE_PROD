import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { CallSheetsController } from "./call-sheets.controller";
import { CallSheetsService } from "./call-sheets.service";

@Module({
  imports: [PrismaModule],
  controllers: [CallSheetsController],
  providers: [CallSheetsService],
})
export class CallSheetsModule {}
