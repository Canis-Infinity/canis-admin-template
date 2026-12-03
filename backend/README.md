# Backend

NestJS 模組化單體，使用 TypeScript strict 與 tsc decorator metadata。完整系統說明見 [根目錄 README](../README.md)，依賴規則見 [AGENTS.md](AGENTS.md)。

## 本機啟動

```powershell
npm ci
Copy-Item .env.example .env
npm run build
npm start
```

GET http://localhost:4000/api/health 回傳程序健康狀態。沒有資料庫、登入、授權或可消耗額度的 AI controller。

開發時先 build，再於兩個終端機分別執行 `npm run build:watch` 與 `npm run dev`。環境變數由 Node 載入 .env，環境變更後需重新啟動。

## 模組

- config/environment.ts：集中驗證啟動設定。
- modules/health：HTTP 健康檢查。
- modules/ai/ai.port.ts：供應商無關的輸入、輸出與錯誤契約。
- modules/ai/ai.service.ts：輸入檢查、功能開關、逾時、併發限制。
- modules/ai/providers：Mock 與 OpenAI Responses API adapter。
- ai.module.ts：依配置裝配 provider，只輸出 AiService。

新業務模組透過 AiModule 匯入服務，不直接依賴 OpenAI provider。模型輸出不是可信指令，不可直接執行 SQL 或 shell。

## 環境變數

| 名稱                 | 預設  | 用途                              |
| -------------------- | ----- | --------------------------------- |
| PORT                 | 4000  | 程序監聽埠                        |
| BACKEND_PORT         | 4000  | Compose 的主機映射埠              |
| AI_ENABLED           | false | 是否允許 AI service 生成          |
| AI_PROVIDER          | mock  | mock 或 openai                    |
| AI_API_KEY           | 空白  | 僅後端使用的模型金鑰              |
| AI_MODEL             | 空白  | 實際帳號可用的模型 ID             |
| AI_TIMEOUT_MS        | 30000 | 逾時毫秒，上限 120000             |
| AI_MAX_CONCURRENCY   | 3     | 單程序併發，範圍 1 至 20          |
| AI_MAX_OUTPUT_TOKENS | 1024  | 輸出 token 上限，範圍 16 至 16384 |

OpenAI 啟用時缺少金鑰或模型會使啟動失敗。預設 mock 不連外；AI_ENABLED=false 時即使 mock 也不允許呼叫。真實金鑰不得放進 Git 或 Docker build argument。

## 業務服務內使用

```ts
@Module({ imports: [AiModule], providers: [SummaryService] })
export class SummaryModule {}

@Injectable()
export class SummaryService {
  constructor(private readonly ai: AiService) {}
  summarize(input: string) {
    return this.ai.generate({ input, instructions: "請用繁體中文摘要內容。" })
  }
}
```

此例只示範依賴方向，不會建立公開 endpoint。需要自行匯入 Nest decorators、AiModule 與 AiService。對外開放前必須新增身分、授權、額度與限流。

錯誤代碼：DISABLED、INVALID_INPUT、BUSY、TIMEOUT、PROVIDER_ERROR。provider 必須遵守 AbortSignal。沒有自動重試，避免重複消耗；不記錄原始 prompt、回應或供應商錯誤。OpenAI 請求 store=false 不代表公司資料可以無條件傳送第三方，仍需符合專案資料政策。

## 驗證與部署

```powershell
npm run typecheck
npm run format:check
npm test
npm run build
docker compose config --quiet
docker compose up -d --build
```

測試不連外，涵蓋功能開關、輸入限制、併發、逾時、失敗遮罩、OpenAI 格式映射與環境配置。

Compose 與前端完全分開，只有 backend service。正式部署需獨立處理 TLS、反向代理與日誌保存。單程序併發不是跨主機限流；尚未加入 queue、RAG、串流、持久化用量與租戶額度，需求確立後再以模組擴充。
