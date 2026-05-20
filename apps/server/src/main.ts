import { prisma } from '@repo/db';
import app from '.';
import { logger } from './utils/logger';

const port = 5000;

async function run() {
  try {
    
    await prisma.$connect();
    logger.info("Database Connected Successfully");
    logger.info(`Server is running on http://localhost:${port}`);
    
    Bun.serve({
      port: port,
      fetch: app.fetch,
    });

  } catch (error) {
    logger.error(error, "Database Connection Failed");
    await prisma.$disconnect();
    process.exit(1);
  }
}
run();