/**
 * Module boundary: media.
 * Media metadata per tenant; binary storage lives in infrastructure/storage.
 */
export type {
  MediaAssetView,
  MediaKindValue,
  RegisterMediaInput,
} from './media.types';
export { registerMediaSchema } from './media.schema';
export type { RegisterMediaSchemaInput } from './media.schema';
