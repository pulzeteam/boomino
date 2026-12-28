import type { CafeId, ObjectIdString, UserId } from '@/shared/types';

export type MembershipStatusValue = 'INVITED' | 'ACTIVE' | 'SUSPENDED' | 'REMOVED';

export interface MembershipView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly userId: UserId;
  readonly roleId: ObjectIdString;
  readonly status: MembershipStatusValue;
  readonly createdAt: Date;
}

export type CreateMembershipInput = {
  readonly cafeId: CafeId;
  readonly userId: UserId;
  readonly roleId: ObjectIdString;
};
