import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createPlanSchema = z.object({
  code: z.string().min(2).max(40),
  name: z.string().min(2).max(80),
  duration: z.enum(['ONE_MONTH', 'THREE_MONTHS', 'SIX_MONTHS', 'TWELVE_MONTHS']),
  durationMonths: z.union([
    z.literal(1),
    z.literal(3),
    z.literal(6),
    z.literal(12),
  ]),
  price: z.number().int().min(0),
  features: z.array(z.string().max(120)).default([]),
});

export const subscribeSchema = z.object({
  planId: objectIdSchema,
  autoRenew: z.boolean().default(false),
});

export type CreatePlanSchemaInput = z.infer<typeof createPlanSchema>;
export type SubscribeSchemaInput = z.infer<typeof subscribeSchema>;
