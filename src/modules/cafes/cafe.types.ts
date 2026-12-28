import type { CafeId, JsonObject, UserId } from '@/shared/types';

export type CafeStatusValue = 'DRAFT' | 'ACTIVE' | 'SUSPENDED' | 'ARCHIVED';

export interface CafePalette {
  readonly name: string;
  readonly primaryColor: string;
  readonly secondaryColor: string;
  readonly accentColor: string;
  readonly backgroundColor: string;
  readonly surfaceColor: string;
  readonly textColor: string;
  readonly mutedColor: string;
}

/** Reserved payloads for the canvas / slide builder and Nano Banana 3. */
export type ReservedBuilderPayload = JsonObject;

export interface CafeSummary {
  readonly id: CafeId;
  readonly ownerId: UserId;
  readonly name: string;
  readonly slug: string;
  readonly description: string | null;
  readonly status: CafeStatusValue;
  readonly palette: CafePalette | null;
  readonly canvasReserved: ReservedBuilderPayload | null;
  readonly slidesReserved: ReservedBuilderPayload | null;
  readonly nanoBananaReserved: ReservedBuilderPayload | null;
  readonly marketplaceReserved: ReservedBuilderPayload | null;
}

export type CreateCafeInput = {
  readonly name: string;
  readonly slug: string;
  readonly description?: string;
  readonly palette?: CafePalette;
};

export type UpdateCafeInput = {
  readonly name?: string;
  readonly description?: string;
  readonly status?: CafeStatusValue;
};
