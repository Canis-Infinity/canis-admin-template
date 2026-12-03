import { test } from "node:test"
import assert from "node:assert/strict"
import { AiService } from "./ai.service"
import { AiError, type AiProvider } from "./ai.port"
import { MockAiProvider } from "./providers/mock.provider"
import { OpenAiProvider } from "./providers/openai.provider"
import { loadEnvironment } from "../../config/environment"
const options = { enabled: true, timeoutMs: 500, maxConcurrency: 1 }
const hasCode = (code: string) => (error: unknown) =>
  error instanceof AiError && error.code === code
test("disabled AI never calls a provider", async () => {
  let calls = 0
  const service = new AiService(
    {
      generate: async () => {
        calls++
        throw new Error("must not call")
      },
    },
    { ...options, enabled: false }
  )
  await assert.rejects(
    service.generate({ input: "hello" }),
    hasCode("DISABLED")
  )
  assert.equal(calls, 0)
})
test("rejects empty and oversized input", async () => {
  const service = new AiService(new MockAiProvider(), options)
  await assert.rejects(
    service.generate({ input: "  " }),
    hasCode("INVALID_INPUT")
  )
  await assert.rejects(
    service.generate({ input: "x".repeat(16001) }),
    hasCode("INVALID_INPUT")
  )
})
test("limits concurrency and releases capacity after success", async () => {
  let finish!: () => void
  const provider: AiProvider = {
    generate: () =>
      new Promise((resolve) => {
        finish = () => resolve({ text: "ok", model: "mock" })
      }),
  }
  const service = new AiService(provider, options)
  const first = service.generate({ input: "first" })
  await assert.rejects(service.generate({ input: "second" }), hasCode("BUSY"))
  finish()
  await first
  const next = service.generate({ input: "third" })
  finish()
  assert.equal((await next).text, "ok")
})
test("timeout aborts request and permits recovery", async () => {
  let aborted = false
  const provider: AiProvider = {
    generate: (_, signal) =>
      new Promise((_, reject) =>
        signal.addEventListener("abort", () => {
          aborted = true
          reject(new Error("aborted"))
        })
      ),
  }
  const service = new AiService(provider, { ...options, timeoutMs: 10 })
  await assert.rejects(service.generate({ input: "hello" }), hasCode("TIMEOUT"))
  assert.equal(aborted, true)
  await assert.rejects(service.generate({ input: "again" }), hasCode("TIMEOUT"))
})
test("provider failure is sanitized and releases capacity", async () => {
  const service = new AiService(
    {
      generate: async () => {
        throw new Error("secret provider diagnostic")
      },
    },
    options
  )
  await assert.rejects(
    service.generate({ input: "hello" }),
    hasCode("PROVIDER_ERROR")
  )
  await assert.rejects(
    service.generate({ input: "again" }),
    hasCode("PROVIDER_ERROR")
  )
})
test("OpenAI adapter extracts output_text and disables provider storage", async () => {
  let body: Record<string, unknown> = {}
  const fetcher: typeof fetch = async (_url, init) => {
    body = JSON.parse(String(init?.body))
    return Response.json({
      status: "completed",
      model: "test-model",
      output: [
        { type: "reasoning" },
        { type: "message", content: [{ type: "output_text", text: "hello" }] },
      ],
      usage: { input_tokens: 2, output_tokens: 1 },
    })
  }
  const result = await new OpenAiProvider(
    { apiKey: "test-only", model: "test-model", maxOutputTokens: 100 },
    fetcher
  ).generate({ input: "hi" }, new AbortController().signal)
  assert.equal(body.store, false)
  assert.equal(body.max_output_tokens, 100)
  assert.equal(result.text, "hello")
  assert.equal(result.usage?.inputTokens, 2)
})
test("OpenAI adapter rejects incomplete and refused responses", async () => {
  for (const response of [
    { status: "incomplete", model: "test", output: [] },
    {
      status: "completed",
      model: "test",
      output: [{ type: "message", content: [{ type: "refusal" }] }],
    },
  ]) {
    const provider = new OpenAiProvider(
      { apiKey: "test", model: "test", maxOutputTokens: 100 },
      async () => Response.json(response)
    )
    await assert.rejects(
      provider.generate({ input: "hi" }, new AbortController().signal),
      hasCode("PROVIDER_ERROR")
    )
  }
})
test("environment defaults AI off and validates production provider configuration", () => {
  assert.equal(loadEnvironment({}).AI_ENABLED, "false")
  assert.throws(() =>
    loadEnvironment({ AI_ENABLED: "true", AI_PROVIDER: "openai" })
  )
  assert.throws(() => loadEnvironment({ AI_MAX_CONCURRENCY: "0" }))
})
