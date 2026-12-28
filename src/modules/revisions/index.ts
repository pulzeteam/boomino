/**
 * Module boundary: revisions.
 * Immutable snapshots for undo / history of menu content.
 */
export type {
  CreateRevisionInput,
  RevisionEntityTypeValue,
  RevisionView,
} from './revision.types';
export {
  createRevisionSchema,
  revisionEntityTypeSchema,
} from './revision.schema';
export type { CreateRevisionSchemaInput } from './revision.schema';
