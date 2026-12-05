import { join } from 'node:path';
import { DataSourceOptions } from 'typeorm';

export interface DatabaseConnectionConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  name: string;
  ssl: boolean;
}

export function createDataSourceOptions(
  db: DatabaseConnectionConfig,
  nodeEnv: string,
): DataSourceOptions {
  const isDev = nodeEnv === 'development';

  return {
    type: 'postgres',
    host: db.host,
    port: db.port,
    username: db.user,
    password: db.password,
    database: db.name,
    ssl: db.ssl ? { rejectUnauthorized: false } : false,
    entities: [join(import.meta.dirname, '..', '..', '**', '*.entity.js')],
    migrations: [join(import.meta.dirname, 'migrations', '*.js')],
    migrationsTableName: 'typeorm_migrations',
    synchronize: false,
    logging: isDev ? ['error', 'warn', 'schema'] : ['error'],
    extra: {
      max: 20,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    },
  };
}
