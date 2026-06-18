import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { ConfigModule } from "@nestjs/config";
import configuration from "./config/configuration";
import { AuthModule } from "./auth/auth.module";
import { JwtAuthGuard } from "./auth/jwt-auth.guard";
import { HealthModule } from "./health/health.module";
import { ProductionMembersModule } from "./members/production-members.module";
import { PrismaModule } from "./prisma/prisma.module";
import { ProductionsModule } from "./productions/productions.module";
import { ScenesModule } from "./scenes/scenes.module";
import { ScriptsModule } from "./scripts/scripts.module";
import { UsersModule } from "./users/users.module";
import { PermissionGuard } from "./common/guards/permission.guard";
import { SchedulesModule } from "./schedules/schedules.module";
import { CallSheetsModule } from "./call-sheets/call-sheets.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: [".env", "../../packages/db/.env"],
    }),
    PrismaModule,
    AuthModule,
    HealthModule,
    UsersModule,
    ProductionsModule,
    ProductionMembersModule,
    ScriptsModule,
    ScenesModule,
    SchedulesModule,
    CallSheetsModule,
  ],
  providers: [
    PermissionGuard,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
