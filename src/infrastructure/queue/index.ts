import 'server-only';

import type { JobsOptions, WorkerOptions } from 'bullmq';

import { QUEUE_NAMES, type QueueName } from '@/shared/constants';

/**
 * Queue skeleton (BullMQ). Types and entry point only.
 * This file is not wired into the Next.js app: Route Handlers and Server
 * Actions must enqueue work through module services, not directly.
 */

export { QUEUE_NAMES };
export type { QueueName };

export interface QueueConfig {
  readonly name: QueueName;
  readonly prefix: string;
  readonly defaultJobOptions: JobsOptions;
}

export interface EnqueueOptions {
  readonly delayMs?: number;
  readonly attempts?: number;
  readonly jobId?: string;
}

/** Job payloads reserved for the worker. Extend as jobs are added. */
export interface JobPayloadMap {
  [QUEUE_NAMES.DEFAULT]: { readonly task: string };
  [QUEUE_NAMES.AI_IMPORT]: {
    readonly cafeId: string;
    readonly importJobId: string;
  };
  [QUEUE_NAMES.SUBSCRIPTION_RENEWAL]: {
    readonly subscriptionId: string;
  };
  [QUEUE_NAMES.MEDIA_PROCESSING]: {
    readonly cafeId: string;
    readonly mediaId: string;
  };
}

export type JobName = keyof JobPayloadMap;
export type JobPayload<K extends JobName> = JobPayloadMap[K];

export function getQueueConfig(name: QueueName): QueueConfig {
  return {
    name,
    prefix: process.env.QUEUE_PREFIX ?? 'boomino',
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5_000 },
      removeOnComplete: { count: 1_000 },
      removeOnFail: { count: 5_000 },
    },
  };
}

export function getWorkerOptions(concurrency?: number): Pick<WorkerOptions, 'concurrency'> {
  const fallback = Number(process.env.WORKER_CONCURRENCY ?? '5');
  return {
    concurrency: concurrency ?? (Number.isFinite(fallback) && fallback > 0 ? fallback : 5),
  };
}
