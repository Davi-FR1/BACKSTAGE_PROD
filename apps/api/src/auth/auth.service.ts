import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { BACKSTAGE_ORG_ID } from "@prod/shared";
import { PrismaService } from "../prisma/prisma.service";
import type { AuthUser, JwtPayload } from "./auth.types";
import { MockLoginDto } from "./dto/mock-login.dto";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async mockLogin(dto: MockLoginDto) {
    let user = await this.prisma.db.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      user = await this.prisma.db.user.create({
        data: {
          email: dto.email,
          name: dto.name ?? dto.email.split("@")[0],
          organizationId: BACKSTAGE_ORG_ID,
        },
      });
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      devRoleSlug: dto.roleSlug,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>("jwt.secret"),
      expiresIn: this.configService.get<string>("jwt.expiresIn"),
    });

    return {
      accessToken,
      user: this.toAuthUser(payload),
    };
  }

  async validatePayload(payload: JwtPayload): Promise<AuthUser> {
    const user = await this.prisma.db.user.findUnique({
      where: { id: payload.sub },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException("Usuário inválido ou inativo");
    }

    return this.toAuthUser(payload);
  }

  private toAuthUser(payload: JwtPayload): AuthUser {
    return {
      id: payload.sub,
      email: payload.email,
      devRoleSlug: payload.devRoleSlug,
    };
  }
}
