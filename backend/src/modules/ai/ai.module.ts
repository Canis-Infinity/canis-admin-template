import { Module } from "@nestjs/common"
import { loadEnvironment } from "../../config/environment"
import { AiService } from "./ai.service"
import { MockAiProvider } from "./providers/mock.provider"
import { OpenAiProvider } from "./providers/openai.provider"
@Module({
  providers: [
    {
      provide: AiService,
      useFactory: () => {
        const env = loadEnvironment()
        const provider =
          env.AI_PROVIDER === "openai"
            ? new OpenAiProvider({
                apiKey: env.AI_API_KEY,
                model: env.AI_MODEL,
                maxOutputTokens: env.AI_MAX_OUTPUT_TOKENS,
              })
            : new MockAiProvider()
        return new AiService(provider, {
          enabled: env.AI_ENABLED === "true",
          timeoutMs: env.AI_TIMEOUT_MS,
          maxConcurrency: env.AI_MAX_CONCURRENCY,
        })
      },
    },
  ],
  exports: [AiService],
})
export class AiModule {}
