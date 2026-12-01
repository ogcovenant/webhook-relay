import { Module } from "@nestjs/common";
import { RedisModule } from "../redis/redis.module.js";
import { CACHE_ADAPTER } from "./interfaces/cache-adapter.interface.js";
import { RedisCacheAdapter } from "./adapters/redis.adapter.js";

@Module({
  imports: [RedisModule],
  providers: [
    {
      provide: CACHE_ADAPTER,
      useClass: RedisCacheAdapter
    }
  ],
  exports: [CACHE_ADAPTER]
})
export class CacheModule { }
