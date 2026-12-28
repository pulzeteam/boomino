/**
 * Module boundary: categories.
 * Categories belong to a menu inside one cafe.
 */
export type {
  CategoryView,
  CreateCategoryInput,
  UpdateCategoryInput,
} from './category.types';
export {
  createCategorySchema,
  updateCategorySchema,
} from './category.schema';
export type {
  CreateCategorySchemaInput,
  UpdateCategorySchemaInput,
} from './category.schema';
