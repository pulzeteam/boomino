/**
 * Module boundary: access-control.
 * Roles, permissions and authorization checks.
 */
export type {
  PermissionView,
  RoleView,
  TenantScope,
} from './role.types';
export {
  createRoleSchema,
  permissionCodeSchema,
  tenantScopeSchema,
} from './role.schema';
export type {
  CreateRoleSchemaInput,
} from './role.schema';
