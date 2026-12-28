import type { CafeId, ObjectIdString } from '@/shared/types';

export type SelectionTypeValue = 'SINGLE' | 'MULTIPLE';

export interface ModifierView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly groupId: ObjectIdString;
  readonly name: string;
  readonly priceDelta: number;
  readonly isDefault: boolean;
  readonly isActive: boolean;
  readonly sortOrder: number;
}

export interface ModifierGroupView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly name: string;
  readonly selectionType: SelectionTypeValue;
  readonly minSelect: number;
  readonly maxSelect: number;
  readonly isActive: boolean;
  readonly modifiers: readonly ModifierView[];
}

export type CreateModifierGroupInput = {
  readonly name: string;
  readonly selectionType?: SelectionTypeValue;
  readonly minSelect?: number;
  readonly maxSelect?: number;
};

export type CreateModifierInput = {
  readonly groupId: ObjectIdString;
  readonly name: string;
  readonly priceDelta?: number;
  readonly isDefault?: boolean;
};
