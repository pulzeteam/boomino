import type { UserId } from '@/shared/types';

export type UserStatusValue = 'ACTIVE' | 'INVITED' | 'SUSPENDED';

export interface UserProfile {
  readonly id: UserId;
  readonly email: string;
  readonly name: string | null;
  readonly phone: string | null;
  readonly status: UserStatusValue;
  readonly createdAt: Date;
}

export type CreateUserInput = {
  readonly email: string;
  readonly name?: string;
  readonly phone?: string;
};

export type UpdateUserInput = {
  readonly name?: string;
  readonly phone?: string;
  readonly status?: UserStatusValue;
};
