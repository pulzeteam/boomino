import { z } from 'zod';

export const registerMediaSchema = z.object({
  kind: z.enum(['IMAGE', 'VIDEO', 'DOCUMENT']).default('IMAGE'),
  storageKey: z.string().min(1).max(500),
  url: z.string().url().max(2000),
  mimeType: z.string().min(3).max(120),
  sizeBytes: z.number().int().min(0),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  alt: z.string().max(300).optional(),
});

export type RegisterMediaSchemaInput = z.infer<typeof registerMediaSchema>;
