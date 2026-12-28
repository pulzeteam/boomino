import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createPaymentSchema = z.object({
  subscriptionId: objectIdSchema.optional(),
  amount: z.number().int().min(0),
  gateway: z.string().min(1).max(40).optional(),
});

/** Shape of a gateway callback after server-side verification. */
export const paymentCallbackSchema = z.object({
  paymentId: objectIdSchema,
  gatewayRefId: z.string().min(1).max(120),
  status: z.enum(['PAID', 'FAILED']),
});

export type CreatePaymentSchemaInput = z.infer<typeof createPaymentSchema>;
export type PaymentCallbackSchemaInput = z.infer<typeof paymentCallbackSchema>;
