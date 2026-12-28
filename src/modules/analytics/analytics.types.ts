import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export interface AnalyticsEventView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly type: string;
  readonly payload: JsonObject | null;
  readonly occurredAt: Date;
}

export type TrackEventInput = {
  readonly type: string;
  readonly payload?: JsonObject;
};
