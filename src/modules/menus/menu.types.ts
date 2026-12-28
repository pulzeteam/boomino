import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export type MenuStatusValue = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

/** Reserved structure for the future canvas editor. No logic yet. */
export type CanvasReserved = JsonObject;

/** Reserved structure for the future slide editor. No logic yet. */
export type SlidesReserved = JsonObject;

export interface MenuView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly title: string;
  readonly slug: string;
  readonly description: string | null;
  readonly status: MenuStatusValue;
  readonly canvasReserved: CanvasReserved | null;
  readonly slidesReserved: SlidesReserved | null;
  readonly nanoBananaReserved: JsonObject | null;
}

export type CreateMenuInput = {
  readonly title: string;
  readonly slug: string;
  readonly description?: string;
};

export type UpdateMenuInput = {
  readonly title?: string;
  readonly description?: string;
  readonly status?: MenuStatusValue;
};
