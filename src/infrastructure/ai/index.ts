import 'server-only';

/**
 * AI provider skeleton. Reserved for AI menu import and Nano Banana 3.
 * Types and entry point only; no network calls are made here.
 */

export type AiCapability = 'menu-import' | 'image-generation' | 'text-generation';

export interface AiConfig {
  readonly provider: string;
  readonly apiKey: string;
  readonly model: string;
  readonly timeoutMs: number;
}

export function getAiConfig(): AiConfig {
  const timeout = Number(process.env.AI_TIMEOUT_MS ?? '30000');
  return {
    provider: process.env.AI_PROVIDER ?? '',
    apiKey: process.env.AI_API_KEY ?? '',
    model: process.env.AI_MODEL ?? '',
    timeoutMs: Number.isFinite(timeout) && timeout > 0 ? timeout : 30_000,
  };
}

export interface AiPromptInput {
  readonly capability: AiCapability;
  readonly prompt: string;
  readonly images?: readonly string[];
  readonly metadata?: Readonly<Record<string, string | number | boolean>>;
}

export interface AiPromptResult {
  readonly text?: string;
  readonly imageUrls?: readonly string[];
  readonly model: string;
  readonly usage?: {
    readonly inputTokens?: number;
    readonly outputTokens?: number;
  };
}

/** Contract every AI provider adapter must implement. */
export interface AiProvider {
  readonly name: string;
  generate(input: AiPromptInput): Promise<AiPromptResult>;
}
