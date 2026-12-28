import 'server-only';

/**
 * Object storage skeleton (S3 compatible). Interface only, no implementation.
 */

export interface StorageConfig {
  readonly endpoint: string;
  readonly region: string;
  readonly bucket: string;
  readonly accessKey: string;
  readonly secretKey: string;
  readonly publicBaseUrl: string;
}

export function getStorageConfig(): StorageConfig {
  const endpoint = process.env.STORAGE_ENDPOINT ?? '';
  const region = process.env.STORAGE_REGION ?? '';
  const bucket = process.env.STORAGE_BUCKET ?? '';
  const accessKey = process.env.STORAGE_ACCESS_KEY ?? '';
  const secretKey = process.env.STORAGE_SECRET_KEY ?? '';
  const publicBaseUrl = process.env.STORAGE_PUBLIC_BASE_URL ?? '';

  return { endpoint, region, bucket, accessKey, secretKey, publicBaseUrl };
}

export interface PutObjectInput {
  readonly key: string;
  readonly body: Uint8Array | Buffer;
  readonly contentType: string;
  readonly cacheControl?: string;
}

export interface StoredObject {
  readonly key: string;
  readonly url: string;
  readonly sizeBytes: number;
  readonly contentType: string;
}

export interface StorageProvider {
  putObject(input: PutObjectInput): Promise<StoredObject>;
  deleteObject(key: string): Promise<void>;
  getPublicUrl(key: string): string;
  getSignedUrl(key: string, expiresInSeconds?: number): Promise<string>;
}
