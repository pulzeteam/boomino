import type { CafeId, ObjectIdString } from '@/shared/types';

/** Tenant scope for a check. `cafeId: null` means a system-wide role. */
export interface TenantScope {
  readonly cafeId: CafeId | null;
}

export interface PermissionView {
  readonly id: ObjectIdString;
  readonly code: string;
  readonly resource: string;
  readonly action: string;
  readonly description: string | null;
}

export interface RoleView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId | null;
  readonly name: string;
  readonly slug: string;
  readonly isSystem: boolean;
  readonly permissions: readonly PermissionView[];
}

export type CreateRoleInput = {
  readonly cafeId?: CafeId;
  readonly name: string;
  readonly slug: string;
  readonly description?: string;
  readonly permissionCodes: readonly string[];
};
