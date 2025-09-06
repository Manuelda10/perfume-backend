import { logger, pool } from '@perfume/shared/src';

async function main() {
  const { rows } = await pool.query('SELECT 1 as ok');
  logger.info({ ok: rows[0]?.ok === 1 }, 'catalog-service health check');
}

main().catch((e) => {
  // no cierres el pool aquí, es un check rápido
  console.error(e);
  process.exit(1);
});