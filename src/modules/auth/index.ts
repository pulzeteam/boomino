/**
 * Module boundary: auth.
 * Other modules and app layer may import only from this file.
 * Dependency rule: modules -> shared | infrastructure (never the reverse).
 */
export type {
  AuthSession,
  LoginInput,
  RegisterInput,
  SessionUser,
} from './auth.types';
export {
  loginSchema,
  registerSchema,
} from './auth.schema';
export type {
  LoginSchemaInput,
  RegisterSchemaInput,
} from './auth.schema';
