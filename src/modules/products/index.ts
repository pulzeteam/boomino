/**
 * Module boundary: products.
 * Menu items with prices in the smallest currency unit (IRR).
 */
export type {
  CreateProductInput,
  ProductView,
  UpdateProductInput,
} from './product.types';
export {
  createProductSchema,
  updateProductSchema,
} from './product.schema';
export type {
  CreateProductSchemaInput,
  UpdateProductSchemaInput,
} from './product.schema';
