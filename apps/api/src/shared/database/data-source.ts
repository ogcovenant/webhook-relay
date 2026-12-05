import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { EnvSchema } from '../../config/config.schema.js';
import { createDataSourceOptions } from './database.options.js';

function buildCliDataSource(): DataSource {
  const envPath = join(process.cwd(), '.env');
  if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
  }

  const env = EnvSchema.parse(process.env);

  return new DataSource(
    createDataSourceOptions(
      {
        host: env.DATABASE_HOST,
        port: env.DATABASE_PORT,
        user: env.DATABASE_USER,
        password: env.DATABASE_PASSWORD,
        name: env.DATABASE_NAME,
        ssl: env.DATABASE_SSL,
      },
      env.NODE_ENV,
    ),
  );
}

export const AppDataSource = buildCliDataSource();
