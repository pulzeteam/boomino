import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createCategorySchema = z.object({
  menuId: objectIdSchema,
  name: z.string().min(1).max(80),
  description: z.string().max(300).optional(),
  sortOrder: z.number().int().min(0).default(0),
});

export const updateCategorySchema = z.object({
  name: z.string().min(1).max(80).optional(),
  description: z.string().max(300).optional(),
  sortOrder: z.number().int().min(0).optional(),
  isActive: z.boolean().optional(),
});

export type CreateCategorySchemaInput = z.infer<typeof createCategorySchema>;
export type UpdateCategorySchemaInput = z.infer<typeof updateCategorySchema>;
