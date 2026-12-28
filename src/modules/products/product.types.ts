import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export interface ProductView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly menuId: ObjectIdString;
  readonly categoryId: ObjectIdString | null;
  readonly name: string;
  readonly description: string | null;
  /** Integer amount in the smallest currency unit (IRR). */
  readonly price: number;
  readonly currency: string;
  readonly imageId: ObjectIdString | null;
  readonly isAvailable: boolean;
  readonly sortOrder: number;
  /** Reserved for Nano Banana 3 and canvas placement. No logic yet. */
  readonly nanoBananaReserved: JsonObject | null;
  readonly canvasReserved: JsonObject | null;
}

export type CreateProductInput = {
  readonly menuId: ObjectIdString;
  readonly categoryId?: ObjectIdString;
  readonly name: string;
  readonly description?: string;
  readonly price: number;
  readonly imageId?: ObjectIdString;
  readonly isAvailable?: boolean;
  readonly sortOrder?: number;
};

export type UpdateProductInput = {
  readonly categoryId?: ObjectIdString | null;
  readonly name?: string;
  readonly description?: string;
  readonly price?: number;
  readonly imageId?: ObjectIdString | null;
  readonly isAvailable?: boolean;
  readonly sortOrder?: number;
};
