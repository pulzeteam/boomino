import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const revisionEntityTypeSchema = z.enum([
  'MENU',
  'CATEGORY',
  'PRODUCT',
  'CAFE_PALETTE',
  'SLIDE',
  'OTHER',
]);

export const createRevisionSchema = z.object({
  entityType: revisionEntityTypeSchema,
  entityId: objectIdSchema,
  snapshot: z.record(z.string(), z.unknown()),
  note: z.string().max(300).optional(),
});

export type CreateRevisionSchemaInput = z.infer<typeof createRevisionSchema>;
