import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export type ReservedMarketplaceStatus = 'DRAFT' | 'RESERVED' | 'ARCHIVED';

export interface MarketplaceSupplierView {
  readonly id: ObjectIdString;
  readonly name: string;
  readonly slug: string;
  readonly contactPhone: string | null;
  readonly region: string | null;
  readonly isActive: boolean;
  readonly status: ReservedMarketplaceStatus;
  readonly reserved: JsonObject | null;
}

export interface CoffeeLotView {
  readonly id: ObjectIdString;
  readonly supplierId: ObjectIdString;
  readonly title: string;
  readonly origin: string | null;
  readonly roastLevel: string | null;
  readonly weightGrams: number | null;
  readonly pricePerKg: number | null;
  readonly currency: string;
  readonly isActive: boolean;
  readonly status: ReservedMarketplaceStatus;
  readonly reserved: JsonObject | null;
}

export interface MarketplaceOrderView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly supplierId: ObjectIdString;
  readonly lotId: ObjectIdString;
  readonly quantityKg: number | null;
  readonly totalAmount: number | null;
  readonly currency: string;
  readonly status: ReservedMarketplaceStatus;
  readonly reserved: JsonObject | null;
}
