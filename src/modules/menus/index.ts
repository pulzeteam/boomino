/**
 * Module boundary: menus.
 * Menu aggregate per tenant with reserved canvas / slide fields.
 */
export type {
  CanvasReserved,
  CreateMenuInput,
  MenuStatusValue,
  MenuView,
  SlidesReserved,
} from './menu.types';
export {
  createMenuSchema,
  updateMenuSchema,
} from './menu.schema';
export type {
  CreateMenuSchemaInput,
  UpdateMenuSchemaInput,
} from './menu.schema';
