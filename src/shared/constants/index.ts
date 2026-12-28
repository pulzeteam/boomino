/**
 * Shared constants (roles, permissions, plans, queue names, reserved keys).
 * This layer must not import from `modules`.
 */

export const APP_NAME = 'Boomino';

/** Tenant scope field used on every tenant-owned collection. */
export const TENANT_FIELD = 'cafe_id';

export const ROLES = {
  OWNER: 'owner',
  MANAGER: 'manager',
  STAFF: 'staff',
} as const;

export type RoleSlug = (typeof ROLES)[keyof typeof ROLES];

export const PERMISSION_RESOURCES = {
  CAFE: 'cafe',
  MEMBER: 'member',
  MENU: 'menu',
  CATEGORY: 'category',
  PRODUCT: 'product',
  MODIFIER: 'modifier',
  MEDIA: 'media',
  SUBSCRIPTION: 'subscription',
  ANALYTICS: 'analytics',
} as const;

export type PermissionResource =
  (typeof PERMISSION_RESOURCES)[keyof typeof PERMISSION_RESOURCES];

export const PERMISSION_ACTIONS = {
  READ: 'read',
  WRITE: 'write',
  DELETE: 'delete',
  MANAGE: 'manage',
} as const;

export type PermissionAction =
  (typeof PERMISSION_ACTIONS)[keyof typeof PERMISSION_ACTIONS];

/** Builds a permission code such as "menu:read". */
export function permissionCode(resource: PermissionResource, action: PermissionAction): string {
  return `${resource}:${action}`;
}

/** Subscription plan durations in months. */
export const PLAN_DURATIONS = {
  ONE_MONTH: 1,
  THREE_MONTHS: 3,
  SIX_MONTHS: 6,
  TWELVE_MONTHS: 12,
} as const;

export type PlanDurationMonths = (typeof PLAN_DURATIONS)[keyof typeof PLAN_DURATIONS];

export const PLAN_CODES = {
  MONTHLY: 'monthly-1',
  QUARTERLY: 'quarterly-3',
  SEMI_ANNUAL: 'semiannual-6',
  ANNUAL: 'annual-12',
} as const;

export type PlanCode = (typeof PLAN_CODES)[keyof typeof PLAN_CODES];

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

export const CURRENCY_CODES = {
  IRR: 'IRR',
  IRT: 'IRT',
} as const;

export type CurrencyCode = (typeof CURRENCY_CODES)[keyof typeof CURRENCY_CODES];

/** Queue names owned by the worker skeleton. */
export const QUEUE_NAMES = {
  DEFAULT: 'default',
  AI_IMPORT: 'ai-import',
  SUBSCRIPTION_RENEWAL: 'subscription-renewal',
  MEDIA_PROCESSING: 'media-processing',
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

/** Names of reserved JSON fields on the Prisma models. */
export const RESERVED_FIELDS = {
  CANVAS: 'canvas_reserved',
  SLIDES: 'slides_reserved',
  NANO_BANANA: 'nano_banana_reserved',
  MARKETPLACE: 'marketplace_reserved',
} as const;
