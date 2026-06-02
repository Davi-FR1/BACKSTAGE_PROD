import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { prisma, type PrismaClient } from "@prod/db";

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  get db(): PrismaClient {
    return prisma;
  }

  async onModuleInit(): Promise<void> {
    await prisma.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await prisma.$disconnect();
  }
}
