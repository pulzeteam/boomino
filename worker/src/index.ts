/**
 * Boomino worker entry point (skeleton).
 * Not wired to the Next.js app yet. BullMQ processors will be registered
 * from `processors/` once job logic is implemented.
 *
 * Note: `src/infrastructure/*` modules are guarded by `server-only`, which
 * only resolves inside the Next.js server runtime. The worker therefore
 * reads its own environment here and will use its own adapter for Redis/queue.
 */
import { QUEUE_NAMES } from '../../src/shared/constants';

export interface WorkerBootstrapInfo {
  readonly queues: readonly string[];
  readonly concurrency: number;
  readonly redisConfigured: boolean;
}

export function describeWorker(): WorkerBootstrapInfo {
  const concurrency = Number(process.env.WORKER_CONCURRENCY ?? '5');

  return {
    queues: Object.values(QUEUE_NAMES),
    concurrency: Number.isFinite(concurrency) && concurrency > 0 ? concurrency : 5,
    redisConfigured: Boolean(process.env.REDIS_URL),
  };
}

if (process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js')) {
  console.info('[worker] skeleton ready; no queues are connected yet', describeWorker());
}
