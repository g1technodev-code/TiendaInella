import { createApp } from "./app";
import { env } from "./config/env";
import { dbClient } from "./shared/infrastructure/database/db-client";
import { logger } from "./shared/infrastructure/logger/logger";

async function bootstrap(): Promise<void> {
  await dbClient.connect();

  const app = createApp();

  app.listen(env.port, () => {
    logger.info(`Server listening on port ${env.port} [${env.nodeEnv}]`);
  });
}

bootstrap().catch((err) => {
  logger.error("Failed to start server", err);
  process.exit(1);
});
