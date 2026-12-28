/**
 * Module boundary: coffee-marketplace.
 * Reserved structure for the future B2B coffee bean marketplace.
 * No business logic is implemented yet.
 */
export type {
  CoffeeLotView,
  MarketplaceOrderView,
  MarketplaceSupplierView,
  ReservedMarketplaceStatus,
} from './coffee-marketplace.types';
export {
  coffeeLotSchema,
  marketplaceOrderSchema,
  marketplaceSupplierSchema,
} from './coffee-marketplace.schema';
export type {
  CoffeeLotSchemaInput,
  MarketplaceOrderSchemaInput,
  MarketplaceSupplierSchemaInput,
} from './coffee-marketplace.schema';
