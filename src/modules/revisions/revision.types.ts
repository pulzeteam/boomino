import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export type RevisionEntityTypeValue =
  | 'MENU'
  | 'CATEGORY'
  | 'PRODUCT'
  | 'CAFE_PALETTE'
  | 'SLIDE'
  | 'OTHER';

export interface RevisionView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly entityType: RevisionEntityTypeValue;
  readonly entityId: ObjectIdString;
  readonly snapshot: JsonObject;
  readonly note: string | null;
  readonly createdById: ObjectIdString | null;
  readonly createdAt: Date;
}

export type CreateRevisionInput = {
  readonly entityType: RevisionEntityTypeValue;
  readonly entityId: ObjectIdString;
  readonly snapshot: JsonObject;
  readonly note?: string;
};
