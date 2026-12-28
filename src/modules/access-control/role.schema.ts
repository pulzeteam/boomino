import { z } from 'zod';

import { objectIdSchema, slugSchema, tenantScopeSchema } from '@/shared/validators';

export { tenantScopeSchema };

/** Permission code such as "menu:read" or "product:manage". */
export const permissionCodeSchema = z
  .string()
  .regex(/^[a-z][a-z0-9-]*:[a-z]+$/, 'Invalid permission code');

export const createRoleSchema = z.object({
  cafeId: objectIdSchema.optional(),
  name: z.string().min(2).max(60),
  slug: slugSchema,
  description: z.string().max(300).optional(),
  permissionCodes: z.array(permissionCodeSchema).max(200),
});

export type CreateRoleSchemaInput = z.infer<typeof createRoleSchema>;
