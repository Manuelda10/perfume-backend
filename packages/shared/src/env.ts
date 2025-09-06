import 'dotenv/config';
import { z } from 'zod';

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required')
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  // exporta un tipo, y lanza un error legible si faltan envs
  // (esto NO impide que el archivo sea módulo porque hay exports arriba)
  throw new Error('Invalid ENV: ' + JSON.stringify(parsed.error.flatten().fieldErrors));
}

export type Env = z.infer<typeof EnvSchema>;
export const env: Env = parsed.data;
