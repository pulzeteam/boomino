/**
 * Shared type definitions. This layer must not import from `modules`.
 */

/** MongoDB ObjectId represented as a 24-character hex string. */
export type ObjectIdString = string;

/** Tenant (cafe) identifier used for tenant isolation. */
export type CafeId = ObjectIdString;
export type UserId = ObjectIdString;

export type Nullable<T> = T | null;

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonValue[] | { [key: string]: JsonValue };
export type JsonObject = { [key: string]: JsonValue };

/** Result type for operations that can fail without throwing. */
export type Result<T, E = Error> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

/** Authenticated request context resolved from the session. */
export interface RequestContext {
  readonly userId: UserId;
  readonly cafeId: CafeId | null;
  readonly roleSlugs: readonly string[];
  readonly permissionCodes: readonly string[];
}

export interface PaginationParams {
  readonly page: number;
  readonly pageSize: number;
}

export interface Paginated<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly pageSize: number;
  readonly total: number;
}

/** Standard API envelope for Route Handlers. */
export type ApiResponse<T> =
  | { readonly success: true; readonly data: T }
  | {
      readonly success: false;
      readonly error: {
        readonly code: string;
        readonly message: string;
        readonly details?: JsonValue;
      };
    };

/** Dynamically readable keys of a generic record. */
export type StringKeyOf<T> = Extract<keyof T, string>;
