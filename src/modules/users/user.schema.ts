import { z } from 'zod';

import { emailSchema, iranPhoneSchema } from '@/shared/validators';

export const createUserSchema = z.object({
  email: emailSchema,
  name: z.string().min(2).max(80).optional(),
  phone: iranPhoneSchema.optional(),
});

export const updateUserSchema = z.object({
  name: z.string().min(2).max(80).optional(),
  phone: iranPhoneSchema.optional(),
  status: z.enum(['ACTIVE', 'INVITED', 'SUSPENDED']).optional(),
});

export type CreateUserSchemaInput = z.infer<typeof createUserSchema>;
export type UpdateUserSchemaInput = z.infer<typeof updateUserSchema>;
