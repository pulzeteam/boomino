import type { CafeId, JsonObject, ObjectIdString, UserId } from '@/shared/types';

export type MediaKindValue = 'IMAGE' | 'VIDEO' | 'DOCUMENT';

export interface MediaAssetView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly uploadedById: UserId | null;
  readonly kind: MediaKindValue;
  readonly storageKey: string;
  readonly url: string;
  readonly mimeType: string;
  readonly sizeBytes: number;
  readonly width: number | null;
  readonly height: number | null;
  readonly alt: string | null;
  /** Reserved for Nano Banana 3 generated media. No logic yet. */
  readonly nanoBananaReserved: JsonObject | null;
}

export type RegisterMediaInput = {
  readonly kind: MediaKindValue;
  readonly storageKey: string;
  readonly url: string;
  readonly mimeType: string;
  readonly sizeBytes: number;
  readonly width?: number;
  readonly height?: number;
  readonly alt?: string;
};
