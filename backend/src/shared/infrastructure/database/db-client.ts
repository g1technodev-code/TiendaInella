import { logger } from "../logger/logger";
import { prisma } from "./prisma-client";

export interface DbClient {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
}

class PrismaDbClient implements DbClient {
  async connect(): Promise<void> {
    await prisma.$connect();
    logger.info("DB client connected via Prisma");
  }

  async disconnect(): Promise<void> {
    await prisma.$disconnect();
    logger.info("DB client disconnected");
  }
}

export const dbClient: DbClient = new PrismaDbClient();
