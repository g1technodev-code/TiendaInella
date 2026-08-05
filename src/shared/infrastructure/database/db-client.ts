import { env } from "../../../config/env";
import { logger } from "../logger/logger";

/**
 * Placeholder database client. Replace with the real driver/ORM
 * (e.g. pg.Pool, Prisma Client, Mongoose connection) when persistence is implemented.
 */
export interface DbClient {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
}

class NoopDbClient implements DbClient {
  async connect(): Promise<void> {
    logger.info(`DB client connecting to ${env.databaseUrl || "(not configured)"}`);
  }

  async disconnect(): Promise<void> {
    logger.info("DB client disconnected");
  }
}

export const dbClient: DbClient = new NoopDbClient();
