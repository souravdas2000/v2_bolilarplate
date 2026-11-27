import { Inject } from "@nestjs/common";
import { CacheService } from "./cache.service";

/**
 * @UseCache(ttl?) method decorator
 * Caches the return value of the decorated method using the first argument as part of the cache key.
 */
export const UseCache = (ttlSeconds = 60): MethodDecorator => {
  const injectCache = Inject(CacheService);

  return (
    target: object,
    propertyKey: string | symbol,
    descriptor: PropertyDescriptor,
  ) => {
    injectCache(target, "cacheService");

    const original = descriptor.value as (
      ...args: unknown[]
    ) => Promise<unknown>;

    descriptor.value = async function (
      this: { cacheService: CacheService },
      ...args: unknown[]
    ) {
      const cacheKey = `${String(propertyKey)}:${JSON.stringify(args)}`;
      const cached = await this.cacheService.get(cacheKey);
      if (cached !== null) return cached;

      const result = await original.apply(this, args);
      await this.cacheService.set(cacheKey, result, ttlSeconds);
      return result;
    };

    return descriptor;
  };
};
