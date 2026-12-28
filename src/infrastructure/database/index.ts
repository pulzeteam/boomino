/**
 * Database entry point. Server-only: never import this from Client Components.
 * Only `infrastructure` and `modules` may use it; `shared` must not.
 */
import 'server-only';

export { prisma } from './client';
export type { Prisma, PrismaClient } from '@prisma/client';
