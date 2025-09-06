import { Pool } from 'pg';
import { env } from './env';
import { logger } from './logger';

export const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30_000,
  allowExitOnIdle: true
});

pool.on('error', (err) => logger.error({ err }, 'Postgres pool error'));
