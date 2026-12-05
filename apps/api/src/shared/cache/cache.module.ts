import { Module } from '@nestjs/common';
import { RedisModule } from '../redis/redis.module.js';
import { REDIS_CACHE_ADAPTER } from './interfaces/cache-adapter.interface.js';
import { RedisCacheAdapter } from './adapters/redis.adapter.js';

@Module({
  imports: [RedisModule],
  providers: [
    {
      provide: REDIS_CACHE_ADAPTER,
      useClass: RedisCacheAdapter,
    },
  ],
  exports: [REDIS_CACHE_ADAPTER],
})
export class CacheModule {}
