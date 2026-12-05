import type { JwtSignOptions } from '@nestjs/jwt';
import * as z from 'zod';

const jwtDurationSchema = z
  .string()
  .regex(/^\d+(s|m|h|d)$/, 'Must be a duration like 15m, 1h, or 7d')
  .transform((val) => val as NonNullable<JwtSignOptions['expiresIn']>);

export const EnvSchema = z.object({
  // Application Configuration
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(4567),
  ALLOWED_ORIGINS: z.string(),

  // Database Configuration
  DATABASE_HOST: z.string(),
  DATABASE_PORT: z.coerce.number(),
  DATABASE_USER: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_SSL: z
    .enum(['true', 'false'])
    .default('false')
    .transform((val) => val === 'true'),

  // Redis Configuration
  REDIS_URL: z.string(),

  // JWT Configuration
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_ACCESS_EXPIRES_IN: jwtDurationSchema.default('15m'),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_REFRESH_EXPIRES_IN: jwtDurationSchema.default('7d'),

  // Mail Configuration
  MAIL_PROVIDER: z.string(),

  // Resend Configuration
  RESEND_API_KEY: z.string(),
});
