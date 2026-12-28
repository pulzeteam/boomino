import type { CafeId, UserId } from '@/shared/types';

/** Minimal user shape stored in a session. */
export interface SessionUser {
  readonly id: UserId;
  readonly email: string;
  readonly name: string | null;
}

/** Authenticated session. `cafeId` is the active tenant, if any. */
export interface AuthSession {
  readonly user: SessionUser;
  readonly cafeId: CafeId | null;
  readonly expiresAt: Date;
}

export type LoginInput = {
  readonly email: string;
  readonly password: string;
};

export type RegisterInput = {
  readonly email: string;
  readonly password: string;
  readonly name?: string;
  readonly phone?: string;
};
