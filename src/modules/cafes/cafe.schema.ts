import { z } from 'zod';

import { cafePaletteSchema, slugSchema } from '@/shared/validators';

export { cafePaletteSchema };

export const createCafeSchema = z.object({
  name: z.string().min(2).max(100),
  slug: slugSchema,
  description: z.string().max(500).optional(),
  palette: cafePaletteSchema.optional(),
});

export const updateCafeSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  description: z.string().max(500).optional(),
  status: z.enum(['DRAFT', 'ACTIVE', 'SUSPENDED', 'ARCHIVED']).optional(),
});

export type CafePaletteSchemaInput = z.infer<typeof cafePaletteSchema>;
export type CreateCafeSchemaInput = z.infer<typeof createCafeSchema>;
export type UpdateCafeSchemaInput = z.infer<typeof updateCafeSchema>;
