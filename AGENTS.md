# 協作與架構規範

本文件適用於整個 repository；frontend、backend 的 AGENTS.md 補充各自規範。使用者在目前對話中的明確指示優先。

## 溝通與交付

- 使用繁體中文。說明變更原因、驗證結果與未完成事項，不能宣稱未執行的檢查已通過。
- 字串使用正確標點，並列項目用「、」；路徑、URL、CLI 參數等必要語法才使用斜線。
- 先讀取 git status 與差異；保留使用者既有修改，不擅自重設、刪除或覆寫。
- 不自行擴大成登入、權限、資料庫或第三方服務實作。需求尚未確定時保留清楚邊界，避免虛構完成度。

## 專案邊界

- frontend：Next.js，所有應用程式碼置於 src；設定、public、scripts、tests 留在前端根目錄。
- backend：NestJS 模組化單體，依業務能力分模組；入口與模組裝配不放業務規則。
- 前後端獨立 package.json、lockfile、環境變數、Dockerfile、docker-compose.yml、ignore 文件。
- 目前只有一個 Git repository，不擅自建立巢狀 .git、workspaces 或共用部署依賴。
- 前後端只能透過明確的 API 契約整合，禁止相互匯入 src、資料庫模型或內部實作。

## 設計原則與耦合限制

1. 高內聚、低耦合：同一業務能力放在同一 feature 或 module，不能把所有邏輯塞進通用 utils。
2. 單一職責：頁面組裝、驗證、業務流程、資料存取、外部供應商分開；不以檔案數量替代清楚責任。
3. 依賴方向：上層組合下層；共用 UI 不依賴 feature；domain contract 不依賴框架或供應商。
4. 依賴反轉：業務使用介面或明確的 service contract，外部 AI、資料庫與儲存實作透過 adapter 注入。
5. 禁止循環依賴、跨模組讀取私有狀態、跨層存取資料庫，以及為避開設計問題濫用全域 service 或 forwardRef。
6. 避免過度抽象：只有出現穩定共用需求才抽 shared；不預建無使用情境的 repository、factory 或萬用設定框架。
7. 資料與呈現分離：不能把 API 副作用塞入基礎 UI；不能讓後端回傳特定前端元件結構。
8. 邊界驗證：外部輸入與回應需要 runtime 驗證；TypeScript 型別不是執行期保證。不要使用 any、ts-ignore 或關閉整份檢查掩蓋問題。
9. 明確失敗：不要吞掉錯誤後假裝成功；使用者訊息與內部診斷分開，避免洩漏機密。
10. 相容性：API 與資料格式改動需說明遷移；localStorage 結構有版本，破壞性變更需設計轉換。

## 可以直接做

- 在已授權需求內新增、重構與修正程式、文件、測試和設定。
- 執行本機 lint、型別檢查、測試、建置、Compose 設定驗證及本機容器驗證。
- 修正本次修改引入的錯誤；範圍內的小型既有問題可一併處理並交代。
- 加入必要依賴並更新對應 lockfile；不得安裝與需求無關的框架。

## 不可以自行做

- 未獲授權不得 git add、commit、push、部署、刪除資料、重寫歷史或執行正式環境 migration。
- 不將密碼、金鑰、真實客戶資料、prompt 原文或私人環境檔放入 Git、映像、日誌或前端 bundle。
- 不以隱藏按鈕、URL 路徑、路由群組或資料夾名稱作為授權判斷。
- 不快取登入回應、管理資料、RSC 回應與 API 結果到 PWA 離線快取。
- 不因測試失敗而移除測試或全面降低規則；已有警告應明確區分，不冒稱全數通過。
- 不執行付費 AI 呼叫、對外傳送公司資料或公開 AI endpoint，除非需求已授權且安全邊界就緒。

## 文件與最新 API

- 涉及框架、套件 API 或配置先讀官方文件；Next.js 優先讀 frontend/node_modules/next/dist/docs。
- 使用 Context7 CLI 時先 library 取得有效 ID，再 docs 查詢；每個問題最多三次，查詢不得含機密。
- 實作或指令變更時同步更新 README、環境範例與架構規範。不要把規範寫成沒有實作的功能宣稱。

## 驗證與 Git

- 前端：typecheck、lint、format:check、build；互動或路由異動執行相關 Playwright 測試。
- 後端：typecheck、format:check、test、build；AI adapter 使用假供應商或攔截請求測試，不消耗真實額度。
- 部署變更：各自執行 docker compose config；具備 Docker 時驗證 build 與 healthcheck。
- Commit 一律使用 `npx @canis22788/git-czx@latest --lang zh-TW`。已選取檔案時加 `--no-add`。
- 提交前檢查 staged diff，不納入不相干修改。不用 git commit 繞過 git-czx。
- 訊息必須有 type、scope、中文 subject、中文 body。scope 表達功能或層次，不可使用專案名稱。
- 若只要求 commit message，僅提供資訊，不執行提交。每個 repository 各提供一份；frontend 與 backend 目前屬於同一 repository。
- 授權 commit 不代表授權 push；完成後回報 commit hash、驗證結果與剩餘風險。
