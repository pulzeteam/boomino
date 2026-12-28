import type { CafeId, ObjectIdString } from '@/shared/types';

export type PlanDurationValue =
  | 'ONE_MONTH'
  | 'THREE_MONTHS'
  | 'SIX_MONTHS'
  | 'TWELVE_MONTHS';

export type SubscriptionStatusValue = 'PENDING' | 'ACTIVE' | 'EXPIRED' | 'CANCELLED';

export interface PlanView {
  readonly id: ObjectIdString;
  readonly code: string;
  readonly name: string;
  readonly duration: PlanDurationValue;
  readonly durationMonths: 1 | 3 | 6 | 12;
  readonly price: number;
  readonly currency: string;
  readonly features: readonly string[];
  readonly isActive: boolean;
}

export interface SubscriptionView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly planId: ObjectIdString;
  readonly status: SubscriptionStatusValue;
  readonly startsAt: Date | null;
  readonly endsAt: Date | null;
  readonly autoRenew: boolean;
}

export type CreatePlanInput = {
  readonly code: string;
  readonly name: string;
  readonly duration: PlanDurationValue;
  readonly durationMonths: 1 | 3 | 6 | 12;
  readonly price: number;
  readonly features: readonly string[];
};

export type SubscribeInput = {
  readonly planId: ObjectIdString;
  readonly autoRenew?: boolean;
};
