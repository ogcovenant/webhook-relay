export interface CacheAdapter {
  get<T>(key: string): Promise<T | null>;
  set<T>(key: string, value: T, ttlSeconds?: number): Promise<void>;
  del<T>(key: string): Promise<void>;
  delbyPattern(pattern: string): Promise<void>;
  getOrSet<T>(key: string, factory: () => Promise<T>, ttlSeconds?: number): Promise<T>;
}

export const CACHE_ADAPTER = Symbol('CACHE_ADAPTER');
