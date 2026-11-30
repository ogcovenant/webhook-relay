import { Module } from "@nestjs/common";
import { REDIS_CLIENT } from "./constants/redis.constants.js";
import { createClient } from 'redis'
import { AppConfigModule } from "../config/config.module.js";
import { AppConfigService } from "../config/config.service.js";

@Module({
  imports: [AppConfigModule],
  providers: [
    {
      inject: [AppConfigService],
      provide: REDIS_CLIENT,
      useFactory: async (config: AppConfigService) => {
        const redisConfig = config.redis

        const client = createClient({
          url: redisConfig.url
        })

        client.on('error', (error) => {
          console.error("Redis error:", error)
        })

        await client.connect()
        return client
      }
    }
  ],
  exports: [REDIS_CLIENT]
})

export class RedisModule { }
