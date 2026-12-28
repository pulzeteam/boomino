import { z } from 'zod';

import { slugSchema } from '@/shared/validators';

export const createMenuSchema = z.object({
  title: z.string().min(2).max(100),
  slug: slugSchema,
  description: z.string().max(500).optional(),
});

export const updateMenuSchema = z.object({
  title: z.string().min(2).max(100).optional(),
  description: z.string().max(500).optional(),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']).optional(),
});

export type CreateMenuSchemaInput = z.infer<typeof createMenuSchema>;
export type UpdateMenuSchemaInput = z.infer<typeof updateMenuSchema>;
