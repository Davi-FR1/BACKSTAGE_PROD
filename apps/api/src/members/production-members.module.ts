import { Module } from "@nestjs/common";
import { ProductionMembersController } from "./production-members.controller";
import { ProductionMembersService } from "./production-members.service";

@Module({
  controllers: [ProductionMembersController],
  providers: [ProductionMembersService],
})
export class ProductionMembersModule {}
