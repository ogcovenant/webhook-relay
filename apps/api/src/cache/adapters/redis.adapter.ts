import { Inject, Injectable } from "@nestjs/common";
import { CacheAdapter } from "../interfaces/cache-adapter.interface.js";
import { REDIS_CLIENT } from "../../redis/constants/redis.constants.js";
import type { RedisClientType } from "redis"

@Injectable()
export class RedisCacheAdapter implements CacheAdapter {
  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: RedisClientType
  ) { }

  async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    const serialized = JSON.stringify(value);

    await this.redis.set(
      key,
      serialized,
      ttlSeconds ? { EX: ttlSeconds } : undefined,
    );
  }

  async get<T>(key: string): Promise<T | null> {
    const raw = await this.redis.get(key);

    if (raw === null) return null;

    return JSON.parse(raw) as T;
  }

  async getOrSet<T>(key: string, factory: () => Promise<T>, ttlSeconds?: number): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== null) return cached;

    const fresh = await factory();
    await this.set<T>(key, fresh, ttlSeconds);
    return fresh;
  }

  async del(key: string): Promise<void> {
    await this.redis.del(key);
  }

  async delByPattern(pattern: string): Promise<void> {
    const batchSize = 100;
    let batch: string[] = [];

    for await (const key of this.redis.scanIterator({
      MATCH: pattern,
      COUNT: batchSize,
    })) {
      batch.push(...key);

      if (batch.length >= batchSize) {
        await this.redis.unlink(batch);
        batch = [];
      }
    }

    if (batch.length > 0) {
      await this.redis.unlink(batch);
    }
  }

}
