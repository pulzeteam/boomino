import type { CafeId, JsonObject, ObjectIdString } from '@/shared/types';

export type AiImportStatusValue = 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export type AiImportSourceType = 'image' | 'pdf' | 'text';

export interface AiImportJobView {
  readonly id: ObjectIdString;
  readonly cafeId: CafeId;
  readonly createdById: ObjectIdString | null;
  readonly sourceType: AiImportSourceType;
  readonly status: AiImportStatusValue;
  readonly input: JsonObject;
  readonly output: JsonObject | null;
  readonly errorMessage: string | null;
  /** Reserved for Nano Banana 3. No logic yet. */
  readonly nanoBananaReserved: JsonObject | null;
  readonly createdAt: Date;
}

export type CreateAiImportJobInput = {
  readonly sourceType: AiImportSourceType;
  readonly input: JsonObject;
};
