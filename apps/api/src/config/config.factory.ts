import { registerAs } from "@nestjs/config";
import { EnvSchema } from "./config.schema.js";

export const rootConfig = registerAs('config', () => {
  const env = EnvSchema.parse(process.env)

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
      host: env.REDIS_HOST,
      port: env.REDIS_PORT,
      password: env.REDIS_PASSWORD
    }
  }
})
