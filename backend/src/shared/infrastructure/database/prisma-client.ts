import { PrismaClient } from "@prisma/client";
import { env } from "../../../config/env";

/**
 * ts-node-dev restarts the process on file changes; without caching on `global`,
 * every hot reload in development would open a new pool of Postgres connections.
 */
declare global {
  var __prismaClient: PrismaClient | undefined;
}

export const prisma: PrismaClient =
  global.__prismaClient ??
  new PrismaClient({
    datasources: { db: { url: env.databaseUrl } },
    log: env.nodeEnv === "development" ? ["warn", "error"] : ["error"],
  });

if (env.nodeEnv !== "production") {
  global.__prismaClient = prisma;
}
