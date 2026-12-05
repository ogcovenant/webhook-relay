import { registerAs } from '@nestjs/config';
import { EnvSchema } from './config.schema.js';

export const rootConfig = registerAs('config', () => {
  const env = EnvSchema.parse(process.env);

  return {
    app: {
      nodeEnv: env.NODE_ENV,
      port: env.PORT,
      allowedOrigins: env.ALLOWED_ORIGINS,
    },
    database: {
      host: env.DATABASE_HOST,
      port: env.DATABASE_PORT,
      user: env.DATABASE_USER,
      password: env.DATABASE_PASSWORD,
      name: env.DATABASE_NAME,
      ssl: env.DATABASE_SSL,
    },
    redis: {
      url: env.REDIS_URL,
    },
    jwt: {
      accessSecret: env.JWT_ACCESS_SECRET,
      accessExpiresIn: env.JWT_ACCESS_EXPIRES_IN,
      refreshSecret: env.JWT_REFRESH_SECRET,
      refreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN,
    },
    mail: {
      provider: env.MAIL_PROVIDER,
      resendApiKey: env.RESEND_API_KEY,
    },
  };
});
