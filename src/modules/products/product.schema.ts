import { z } from 'zod';

import { objectIdSchema } from '@/shared/validators';

export const createProductSchema = z.object({
  menuId: objectIdSchema,
  categoryId: objectIdSchema.optional(),
  name: z.string().min(1).max(120),
  description: z.string().max(1000).optional(),
  price: z.number().int().min(0),
  imageId: objectIdSchema.optional(),
  isAvailable: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0),
});

export const updateProductSchema = z.object({
  categoryId: objectIdSchema.nullable().optional(),
  name: z.string().min(1).max(120).optional(),
  description: z.string().max(1000).optional(),
  price: z.number().int().min(0).optional(),
  imageId: objectIdSchema.nullable().optional(),
  isAvailable: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
});

export type CreateProductSchemaInput = z.infer<typeof createProductSchema>;
export type UpdateProductSchemaInput = z.infer<typeof updateProductSchema>;
