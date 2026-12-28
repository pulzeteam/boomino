import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createModifierGroupSchema = z.object({
  name: z.string().min(1).max(80),
  selectionType: z.enum(['SINGLE', 'MULTIPLE']).default('SINGLE'),
  minSelect: z.number().int().min(0).default(0),
  maxSelect: z.number().int().min(1).default(1),
});

export const createModifierSchema = z.object({
  groupId: objectIdSchema,
  name: z.string().min(1).max(80),
  priceDelta: z.number().int().default(0),
  isDefault: z.boolean().default(false),
});

export type CreateModifierGroupSchemaInput = z.infer<
  typeof createModifierGroupSchema
>;
export type CreateModifierSchemaInput = z.infer<typeof createModifierSchema>;
