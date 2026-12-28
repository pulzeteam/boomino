import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createMembershipSchema = z.object({
  cafeId: objectIdSchema,
  userId: objectIdSchema,
  roleId: objectIdSchema,
});

export const updateMembershipStatusSchema = z.object({
  status: z.enum(['INVITED', 'ACTIVE', 'SUSPENDED', 'REMOVED']),
});

export type CreateMembershipSchemaInput = z.infer<typeof createMembershipSchema>;
export type UpdateMembershipStatusSchemaInput = z.infer<
  typeof updateMembershipStatusSchema
>;
