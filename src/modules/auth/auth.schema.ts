import { z } from 'zod';

import { emailSchema, iranPhoneSchema } from '@/shared/validators';

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8).max(128),
});

export const registerSchema = z.object({
  email: emailSchema,
  password: z.string().min(8).max(128),
  name: z.string().min(2).max(80).optional(),
  phone: iranPhoneSchema.optional(),
});

export type LoginSchemaInput = z.infer<typeof loginSchema>;
export type RegisterSchemaInput = z.infer<typeof registerSchema>;
