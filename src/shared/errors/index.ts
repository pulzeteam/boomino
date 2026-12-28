/**
 * Application error types. No business logic belongs here.
 */

export const ERROR_CODES = {
  BAD_REQUEST: 'BAD_REQUEST',
  VALIDATION: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL: 'INTERNAL_ERROR',
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

export interface AppErrorOptions {
  readonly code?: ErrorCode;
  readonly httpStatus?: number;
  readonly details?: unknown;
  readonly cause?: unknown;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly httpStatus: number;
  readonly details?: unknown;

  constructor(message: string, options: AppErrorOptions = {}) {
    super(message, { cause: options.cause });
    this.name = new.target.name;
    this.code = options.code ?? ERROR_CODES.INTERNAL;
    this.httpStatus = options.httpStatus ?? 500;
    this.details = options.details;
  }
}

export class BadRequestError extends AppError {
  constructor(message = 'Bad request', details?: unknown) {
    super(message, { code: ERROR_CODES.BAD_REQUEST, httpStatus: 400, details });
  }
}

export class ValidationError extends AppError {
  constructor(message = 'Validation failed', details?: unknown) {
    super(message, { code: ERROR_CODES.VALIDATION, httpStatus: 422, details });
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, { code: ERROR_CODES.UNAUTHORIZED, httpStatus: 401 });
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Access denied') {
    super(message, { code: ERROR_CODES.FORBIDDEN, httpStatus: 403 });
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, { code: ERROR_CODES.NOT_FOUND, httpStatus: 404 });
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource conflict', details?: unknown) {
    super(message, { code: ERROR_CODES.CONFLICT, httpStatus: 409, details });
  }
}

export class RateLimitedError extends AppError {
  constructor(message = 'Too many requests') {
    super(message, { code: ERROR_CODES.RATE_LIMITED, httpStatus: 429 });
  }
}

export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}
