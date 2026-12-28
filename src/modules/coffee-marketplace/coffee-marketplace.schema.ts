import { z } from 'zod';

import { iranPhoneSchema, objectIdSchema, slugSchema } from '@/shared/validators';

/** Reserved schemas for the future B2B marketplace. No logic yet. */

export const marketplaceSupplierSchema = z.object({
  name: z.string().min(2).max(120),
  slug: slugSchema,
  contactPhone: iranPhoneSchema.optional(),
  region: z.string().max(80).optional(),
});

export const coffeeLotSchema = z.object({
  supplierId: objectIdSchema,
  title: z.string().min(2).max(160),
  origin: z.string().max(80).optional(),
  roastLevel: z.string().max(40).optional(),
  weightGrams: z.number().int().positive().optional(),
  pricePerKg: z.number().int().min(0).optional(),
});

export const marketplaceOrderSchema = z.object({
  supplierId: objectIdSchema,
  lotId: objectIdSchema,
  quantityKg: z.number().positive().optional(),
});

export type MarketplaceSupplierSchemaInput = z.infer<
  typeof marketplaceSupplierSchema
>;
export type CoffeeLotSchemaInput = z.infer<typeof coffeeLotSchema>;
export type MarketplaceOrderSchemaInput = z.infer<typeof marketplaceOrderSchema>;
