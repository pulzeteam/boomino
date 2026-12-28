/**
 * Shared Zod validators used across modules, Route Handlers and forms.
 */
import { z } from 'zod';

import { PAGINATION_DEFAULTS } from '@/shared/constants';

/** 24-character MongoDB ObjectId hex string. */
export const objectIdSchema = z
  .string()
  .regex(/^[a-f\d]{24}$/i, 'Invalid ObjectId');

export const slugSchema = z
  .string()
  .min(2)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Invalid slug');

/** Iranian mobile number: 09xxxxxxxxx or +989xxxxxxxxx. */
export const iranPhoneSchema = z
  .string()
  .regex(/^(?:\+98|0)9\d{9}$/, 'Invalid Iranian mobile number');

export const hexColorSchema = z
  .string()
  .regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Invalid hex color');

export const emailSchema = z.string().trim().toLowerCase().email().max(254);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(PAGINATION_DEFAULTS.PAGE),
  pageSize: z.coerce
    .number()
    .int()
    .min(1)
    .max(PAGINATION_DEFAULTS.MAX_PAGE_SIZE)
    .default(PAGINATION_DEFAULTS.PAGE_SIZE),
});

export const tenantScopeSchema = z.object({
  cafeId: objectIdSchema,
});

export const cafePaletteSchema = z.object({
  name: z.string().min(1).max(60).default('default'),
  primaryColor: hexColorSchema,
  secondaryColor: hexColorSchema,
  accentColor: hexColorSchema,
  backgroundColor: hexColorSchema,
  surfaceColor: hexColorSchema,
  textColor: hexColorSchema,
  mutedColor: hexColorSchema,
});

export type PaginationInput = z.infer<typeof paginationSchema>;
export type CafePaletteInput = z.infer<typeof cafePaletteSchema>;
