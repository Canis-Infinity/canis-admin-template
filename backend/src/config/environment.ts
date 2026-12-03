import { z } from "zod"
const environmentSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  AI_ENABLED: z.enum(["true", "false"]).default("false"),
  AI_PROVIDER: z.enum(["mock", "openai"]).default("mock"),
  AI_API_KEY: z.string().default(""),
  AI_MODEL: z.string().default(""),
  AI_TIMEOUT_MS: z.coerce.number().int().min(100).max(120000).default(30000),
  AI_MAX_CONCURRENCY: z.coerce.number().int().min(1).max(20).default(3),
  AI_MAX_OUTPUT_TOKENS: z.coerce
    .number()
    .int()
    .min(16)
    .max(16384)
    .default(1024),
})
export type Environment = z.infer<typeof environmentSchema>
export function loadEnvironment(
  env: NodeJS.ProcessEnv = process.env
): Environment {
  const parsed = environmentSchema.safeParse(env)
  if (!parsed.success)
    throw new Error(
      `Invalid environment configuration: ${parsed.error.issues.map((issue) => issue.path.join(".")).join(", ")}`
    )
  if (
    parsed.data.AI_ENABLED === "true" &&
    parsed.data.AI_PROVIDER === "openai" &&
    (!parsed.data.AI_API_KEY.trim() || !parsed.data.AI_MODEL.trim())
  )
    throw new Error(
      "AI_API_KEY and AI_MODEL are required when OpenAI is enabled"
    )
  return parsed.data
}
