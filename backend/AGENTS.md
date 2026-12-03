# 後端開發規範

遵循根目錄 AGENTS.md。本目錄採 NestJS 模組化單體架構。

## 模組與依賴

- app.module 僅組合模組，main 僅處理啟動與全域生命週期。
- modules/<業務名稱> 管理該能力的 controller、service、contract、adapter 與測試。
- controller 處理 HTTP 協定與輸入輸出，不直接呼叫資料庫或 AI 供應商。
- application service 協調業務流程；domain 規則不依賴 Nest、HTTP、ORM 或供應商 SDK。
- adapter 實作介面，透過依賴注入裝配。不要讓業務 service 直接 new 外部 client。
- 跨模組使用 exports 宣告的 service 或契約；不能深層匯入另一模組的 provider、repository 或私有狀態。
- 禁止循環依賴、濫用 global module、使用 forwardRef 掩蓋不合理邊界。
- 尚無資料庫，不預先引入 ORM。決定儲存後再加入 repository、交易與 migration。

## AI 邊界

- 業務模組匯入 AiModule 並注入 AiService；不得自行讀取 AI_API_KEY 或繞過服務直接呼叫供應商。
- AiProvider 是不依賴 Nest 的介面；每個供應商各自實作 adapter，不假設所有供應商相容 OpenAI。
- 模型與 endpoint 由可信伺服器設定選擇；用戶輸入不得決定任意 endpoint、金鑰或無限制輸出額度。
- AI 預設關閉；測試使用 mock。啟用外部模型需在後端設定金鑰與模型。
- 必須限制輸入長度、逾時、輸出 token 與併發，provider 須遵守 AbortSignal。
- 本機併發限制不是跨 replica 限流，也不是每位使用者的額度。對外提供前需加入身分、權限、分散式限流與成本控管。
- 不記錄 prompt、回覆原文、Authorization 或供應商原始錯誤；可記錄去識別 request ID、供應商、耗時、token 用量與錯誤代碼。
- 不自動重試付費生成，避免重複費用。若新增重試，需明定條件、次數、冪等與成本。
- 模型輸出視為不可信資料，結構化結果需 schema 驗證；禁止直接執行模型產生的 SQL、shell 或具有副作用的工具。
- 長時間任務在需求出現時加入 queue、取消與狀態追蹤；不要讓同步 HTTP 無限等待。
- 未完成身分驗證及授權前，不公開任何可消耗模型額度的 controller。

## 配置與驗證

- 環境變數在 config/environment 集中解析，啟動時驗證，不在業務流程各自讀 process.env。
- .env 不進 Git、Docker build context。僅提交 .env.example，正式環境使用部署系統注入。
- npm run typecheck、npm run format:check、npm test、npm run build 必須通過。
- 外部 adapter 用假的 fetch 或 provider 測試成功、失敗、逾時、拒絕及用量映射，不能用真實金鑰跑測試。
- Docker Compose 獨立啟動，health endpoint 不洩漏機密；目前健康檢查只代表程序可回應，不代表外部 AI 可用。
