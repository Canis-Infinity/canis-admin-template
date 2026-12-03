import { z } from "zod"
import {
  AiError,
  type AiProvider,
  type AiRequest,
  type AiResult,
} from "../ai.port"
const responseSchema = z.object({
  status: z.literal("completed"),
  model: z.string(),
  output: z.array(
    z.object({
      type: z.string(),
      content: z
        .array(z.object({ type: z.string(), text: z.string().optional() }))
        .optional(),
    })
  ),
  usage: z
    .object({ input_tokens: z.number(), output_tokens: z.number() })
    .optional(),
})
export class OpenAiProvider implements AiProvider {
  constructor(
    private readonly options: {
      apiKey: string
      model: string
      maxOutputTokens: number
    },
    private readonly fetcher: typeof fetch = fetch
  ) {}
  async generate(request: AiRequest, signal: AbortSignal): Promise<AiResult> {
    const response = await this.fetcher("https://api.openai.com/v1/responses", {
      method: "POST",
      signal,
      headers: {
        Authorization: `Bearer ${this.options.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: this.options.model,
        input: request.input,
        instructions: request.instructions,
        max_output_tokens: this.options.maxOutputTokens,
        store: false,
      }),
    })
    if (!response.ok) {
      await response.body?.cancel()
      throw new AiError("PROVIDER_ERROR")
    }
    const parsed = responseSchema.safeParse(await response.json())
    if (!parsed.success) throw new AiError("PROVIDER_ERROR")
    const text = parsed.data.output
      .flatMap((item) => (item.type === "message" ? (item.content ?? []) : []))
      .filter((item) => item.type === "output_text")
      .map((item) => item.text ?? "")
      .join("\n")
    if (!text.trim()) throw new AiError("PROVIDER_ERROR")
    return {
      text,
      model: parsed.data.model,
      usage: parsed.data.usage
        ? {
            inputTokens: parsed.data.usage.input_tokens,
            outputTokens: parsed.data.usage.output_tokens,
          }
        : undefined,
    }
  }
}
