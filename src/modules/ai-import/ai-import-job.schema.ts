import { z } from 'zod';

export const createAiImportJobSchema = z.object({
  sourceType: z.enum(['image', 'pdf', 'text']),
  input: z.record(z.string(), z.unknown()),
});

export type CreateAiImportJobSchemaInput = z.infer<
  typeof createAiImportJobSchema
>;
