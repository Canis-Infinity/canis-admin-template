export interface AiRequest {
  input: string
  instructions?: string
}
export interface AiResult {
  text: string
  model: string
  usage?: { inputTokens: number; outputTokens: number }
}
export interface AiProvider {
  generate(request: AiRequest, signal: AbortSignal): Promise<AiResult>
}
export type AiErrorCode =
  "DISABLED" | "INVALID_INPUT" | "BUSY" | "TIMEOUT" | "PROVIDER_ERROR"
export class AiError extends Error {
  constructor(readonly code: AiErrorCode) {
    super(`AI request failed: ${code}`)
    this.name = "AiError"
  }
}
