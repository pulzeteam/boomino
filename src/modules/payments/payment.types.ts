import type { CafeId, ObjectIdString } from '@/shared/types';

export type PaymentStatusValue = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export interface PaymentView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly subscriptionId: ObjectIdString | null;
  readonly amount: number;
  readonly currency: string;
  readonly gateway: string | null;
  readonly status: PaymentStatusValue;
  readonly gatewayRefId: string | null;
  readonly paidAt: Date | null;
  readonly createdAt: Date;
}

export type CreatePaymentInput = {
  readonly subscriptionId?: ObjectIdString;
  readonly amount: number;
  readonly gateway?: string;
};
