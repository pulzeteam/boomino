import type { CafeId, ObjectIdString } from '@/shared/types';

export interface CategoryView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly menuId: ObjectIdString;
  readonly name: string;
  readonly description: string | null;
  readonly sortOrder: number;
  readonly isActive: boolean;
}

export type CreateCategoryInput = {
  readonly menuId: ObjectIdString;
  readonly name: string;
  readonly description?: string;
  readonly sortOrder?: number;
};

export type UpdateCategoryInput = {
  readonly name?: string;
  readonly description?: string;
  readonly sortOrder?: number;
  readonly isActive?: boolean;
};
