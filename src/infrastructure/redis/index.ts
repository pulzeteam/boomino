import 'server-only';

/**
 * Redis connection skeleton.
 * Defines connection config and a lazy factory only. No real connection is
 * opened until a module or the worker calls `getRedisConnection()`.
 */
export interface RedisConfig {
  readonly url: string;
  readonly maxRetriesPerRequest: number | null;
  readonly enableReadyCheck: boolean;
  readonly keyPrefix: string;
}

export function getRedisConfig(): RedisConfig {
  const url = process.env.REDIS_URL;
  if (!url) {
    throw new Error('REDIS_URL is not set');
  }

  return {
    url,
    // BullMQ requires maxRetriesPerRequest = null for blocking commands.
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    keyPrefix: process.env.QUEUE_PREFIX ?? 'boomino',
  };
}

export type RedisConnectionOptions = RedisConfig;

/**
 * Returns connection options for ioredis / BullMQ.
 * Kept as a factory so tests can override the config.
 */
export function getRedisConnectionOptions(): RedisConnectionOptions {
  return getRedisConfig();
}
