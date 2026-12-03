import type { AiProvider, AiRequest, AiResult } from "../ai.port"
export class MockAiProvider implements AiProvider {
  async generate(_request: AiRequest, signal: AbortSignal): Promise<AiResult> {
    signal.throwIfAborted()
    return {
      text: "這是 AI 模組的測試回應，未呼叫外部模型。",
      model: "mock",
      usage: { inputTokens: 0, outputTokens: 0 },
    }
  }
}
