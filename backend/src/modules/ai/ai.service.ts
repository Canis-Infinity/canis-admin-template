import { z } from "zod"
import {
  AiError,
  type AiProvider,
  type AiRequest,
  type AiResult,
} from "./ai.port"
const requestSchema = z
  .object({
    input: z.string().trim().min(1).max(16000),
    instructions: z.string().trim().max(8000).optional(),
  })
  .strict()
export class AiService {
  private active = 0
  constructor(
    private readonly provider: AiProvider,
    private readonly options: {
      enabled: boolean
      timeoutMs: number
      maxConcurrency: number
    }
  ) {}
  async generate(request: AiRequest): Promise<AiResult> {
    if (!this.options.enabled) throw new AiError("DISABLED")
    const parsed = requestSchema.safeParse(request)
    if (!parsed.success) throw new AiError("INVALID_INPUT")
    if (this.active >= this.options.maxConcurrency) throw new AiError("BUSY")
    this.active++
    const controller = new AbortController()
    let timer: ReturnType<typeof setTimeout> | undefined
    try {
      return await Promise.race([
        this.provider.generate(parsed.data, controller.signal),
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new AiError("TIMEOUT"))
            controller.abort()
          }, this.options.timeoutMs)
        }),
      ])
    } catch (error) {
      if (error instanceof AiError) throw error
      throw new AiError(
        controller.signal.aborted ? "TIMEOUT" : "PROVIDER_ERROR"
      )
    } finally {
      clearTimeout(timer)
      this.active--
    }
  }
}
