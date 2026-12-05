import { Inject, Logger, Module, OnModuleDestroy } from '@nestjs/common';
import { REDIS_CLIENT } from './constants/redis.constants.js';
import { createClient, type RedisClientType } from 'redis';
import { AppConfigModule } from '../../config/config.module.js';
import { AppConfigService } from '../../config/config.service.js';

@Module({
  imports: [AppConfigModule],
  providers: [
    {
      inject: [AppConfigService],
      provide: REDIS_CLIENT,
      useFactory: async (config: AppConfigService) => {
        const logger = new Logger(RedisModule.name);
        const redisConfig = config.redis;

        const client = createClient({
          url: redisConfig.url,
        });

        client.on('error', (error) => {
          logger.error(
            'Redis client error',
            error instanceof Error ? error.stack : String(error),
          );
        });

        await client.connect();
        logger.log('Connected to Redis');
        return client;
      },
    },
  ],
  exports: [REDIS_CLIENT],
})
export class RedisModule implements OnModuleDestroy {
  private readonly logger = new Logger(RedisModule.name);

  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: RedisClientType,
  ) {}

  async onModuleDestroy(): Promise<void> {
    if (this.redis.isOpen) {
      await this.redis.close();
      this.logger.log('Disconnected from Redis');
    }
  }
}
