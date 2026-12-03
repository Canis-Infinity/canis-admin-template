# Admin Studio

通用後臺起始專案：Next.js 前端與 NestJS 後端獨立管理，以共用版型、JSON 字典、PWA 與可替換 AI adapter 作為基礎。這是可擴充的範本，不是已具備登入、權限與資料庫的正式業務系統。

## 環境

- Node.js 24、npm，依各自 package-lock.json 安裝。
- Docker Desktop，使用 Linux containers。
- Windows 指令以下以 PowerShell 為例；本機前端預設 3000，後端預設 4000。

## 目錄

```text
admin-template/
  AGENTS.md
  README.md
  docs/module-inventory.md
  frontend/
    src/app/                  路由與頁面狀態
    src/components/           UI、版型與共用元件
    src/features/dictionaries/ JSON 字典與本機儲存
    src/config/               網站與導覽設定
    src/hooks/
    src/lib/
    public/                   圖示、service worker、離線頁
    scripts/                  圖示產生與 standalone 啟動
    tests/                    Playwright 互動測試
    Dockerfile
    docker-compose.yml
    .env.example
    .gitignore
    .dockerignore
  backend/
    src/config/               環境變數驗證
    src/modules/health/       健康檢查
    src/modules/ai/           AI 介面、服務與供應商
    Dockerfile
    docker-compose.yml
    .env.example
    .gitignore
    .dockerignore
```

前後端各自維護依賴與 lockfile。根目錄沒有 npm workspace、共用 Compose 或巢狀 Git repository。

## 快速啟動

前端終端機：

```powershell
cd D:\project\admin-template\frontend
npm ci
npm run dev
```

開啟 http://localhost:3000，首頁會導向 `/dashboard`。

後端終端機：

```powershell
cd D:\project\admin-template\backend
npm ci
Copy-Item .env.example .env
npm run build
npm start
```

健康檢查：`http://localhost:4000/api/health`。

後端開發時先 build，再分兩個終端機執行 `npm run build:watch` 與 `npm run dev`。前者編譯 TypeScript，後者監看 dist 並重新啟動。使用 tsc 保留 Nest dependency injection 所需 decorator metadata。

## 目前功能

| 功能                             | 狀態                                                                 |
| -------------------------------- | -------------------------------------------------------------------- |
| 側邊欄、手機抽屜、頂部列、麵包屑 | 已完成；保留元件動畫與鍵盤操作                                       |
| 淺色、深色、系統主題             | 已完成；瀏覽器保存偏好                                               |
| 工作總覽                         | 資訊卡、圖表與常用入口；數據明確標示為示範資料                       |
| 使用者頁                         | 12 筆假資料，支援搜尋、狀態篩選、分頁與本機 CRUD                     |
| JSON 字典                        | 分類樹、搜尋、鍵值、說明、JSON 驗證、格式化、新增、修改、刪除        |
| loading、404、500、503           | 共用畫面；實際 error boundary 與狀態預覽                             |
| PWA                              | 安裝 manifest、圖示、正式環境 service worker、離線提示               |
| SEO                              | 頁面標題、描述、Open Graph、Twitter metadata、noindex 與 robots.txt  |
| AI                               | Mock、OpenAI Responses adapter、逾時、輸入與輸出限制、程序內併發上限 |
| 帳號驗證、授權、資料庫、業務 API | 未實作                                                               |

JSON 字典參考 XR-Learning 的設定模型：`keystr`、`category`、`description`、`jsonvalue`，不是單純的下拉選單清單。鍵值建立後不可改，分類可自行輸入。所有資料僅存在目前瀏覽器的 `admin-studio:json-dictionaries:v1`，清除站台資料會失去修改，不會同步至後端；不得存放密碼與金鑰。

## 元件與視覺原則

- 所有應用程式互動控制項使用現有 shadcn/ui 或 Dice UI，沿用 Base UI preset；不另造按鈕、輸入框、對話框與選單。
- Sidebar 使用官方 Sidebar、Collapsible、SidebarMenuSub 組合，包含系統管理、元件展示與頁面範例三組階層導覽。
- 主題色用於主要操作，如儲存、登入與建立帳號；返回、清空、格式化使用 outline 或 ghost，不能把所有按鈕一律去色。
- Badge 表示狀態，不充當操作入口。一般分類使用 secondary、outline；處理中、成功與失敗使用對應語意色，且同時提供文字。
- 保留原生展開、收合、對話框、hover 與圖表動畫；只在使用者要求減少動態效果時降低動態。
- 內容寬度與間距由 AdminShell 統一，功能頁不再自行指定不同的最大寬度。帳號頁的窄表單是獨立版型。
- `public/offline.html` 是無 React runtime 的獨立離線文件，刻意不依賴應用程式資源。

## 頁面與錯誤處理

- `/dashboard`：工作總覽。
- `/users`：使用者假資料列表，支援搜尋、狀態篩選、分頁與本機 CRUD。
- `/permissions`：角色與權限勾選矩陣，包含部分選取，儲存於本機瀏覽器，與使用者角色指派連動。
- `/dictionaries`：JSON 字典檔設定。
- `/settings`：主題與 PWA 安裝。
- `/login`、`/register`、`/forgot-password`：帳號畫面、Zod 表單驗證與明確示範回應；不傳送密碼、不建立 session、不寄送郵件。
- `/components/charts`：面積、長條、圓餅、甜甜圈、雷達、放射狀長條、折線圖與互動提示。
- `/components/gallery`：常用元件組合，包含 Dice UI QR Code。
- `/components/data-table`：進階資料表，包含篩選、勾選、欄位設定與官方分頁。
- `/components/data-grid`：可編輯與虛擬捲動的資料網格。
- `/components/inputs`：進階輸入與檔案上傳預覽。
- `/components/feedback`：提示訊息、對話框、Sheet、Drawer 與分頁。
- `/components/tables`：搜尋、排序、分頁、空結果與狀態 Badge。
- `/components/forms`：表單驗證、Input、Textarea、Switch、Tabs、Alert、Dialog、Accordion 等範例。
- `/states`：狀態展示與實際錯誤復原測試。
- `/states/loading`、`/states/404`、`/states/500`、`/states/503`：畫面預覽，正常回應 HTTP 200。
- 未匹配路由：真正的 not-found 頁。
- `error.tsx`：捕捉頁面錯誤，使用目前 Next.js 的 retry API 復原。
- `global-error.tsx`：根版型失敗時的獨立文件，不依賴原版型的 provider。

已開始串流的回應無法回頭改 HTTP status。503 展示是視覺元件，正式維護策略需由應用與反向代理明確決定，不會因預覽路徑自動讓整個系統停機。

`(workspace)` 與 `(account)` 只用於組合各自版型，不代表任何角色或權限。未來授權應以操作與資源為契約，在後端可信邊界檢查。

## 獨立 Docker 部署

前端：

```powershell
cd D:\project\admin-template\frontend
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs -f frontend
```

後端：

```powershell
cd D:\project\admin-template\backend
docker compose config --quiet
docker compose up -d --build
docker compose ps
docker compose logs -f backend
```

各自目錄執行 `docker compose down` 停止該應用。兩套 Compose 沒有相互啟動依賴；前端目前不呼叫後端業務 API。日後整合請明訂 API URL、反向代理與網路，不假設不同 Compose 的 service name 可互通。

可在各自 `.env` 設定 `FRONTEND_PORT` 與 `BACKEND_PORT` 改變主機埠。內部服務仍是 3000、4000。正式部署在反向代理終止 HTTPS；本範本不內建網域或憑證。映像使用非 root 使用者與 healthcheck，機密環境檔不進 build context。

## PWA、圖示與 SEO

- 只在 production 註冊 `/sw.js`。使用 `npm run build` 後 `npm start` 或 Docker 驗證。
- Service worker 只快取 `/offline.html`，導覽斷線時顯示離線提示；不快取 API、RSC 與管理資料。
- 更改離線提示時更新 sw.js 的 cache version。新 worker 預設等待舊頁面關閉，不強制中斷使用者操作。
- HTTPS 或 localhost 才能使用 service worker；安裝入口取決於瀏覽器支援。iOS 可透過 Safari 分享選單加入主畫面。
- `public/icons/brand.svg` 為可維護的幾何向量來源；執行 `npm run icons:generate` 產生 192、512、maskable、Apple touch icon 與多尺寸 favicon。
- App Router 輸出 `/manifest.webmanifest`、`/robots.txt`、`/apple-icon.png` 與 `/favicon.ico`。
- 後臺預設禁止索引，沒有建立 sitemap。robots.txt 與 noindex 不能替代登入或權限。
- 使用系統字型，建置不需下載遠端字型。

## AI 支援

目前沒有公開的 AI HTTP endpoint，因此不會因啟動後端就產生模型費用。業務模組可匯入 AiModule 並注入 AiService。

- `AI_ENABLED=false`：預設拒絕生成。
- `AI_PROVIDER=mock`：本機測試，不連外。
- `AI_PROVIDER=openai`：Responses API adapter；啟用時必須設定 `AI_API_KEY` 與可用的 `AI_MODEL`。
- `AI_TIMEOUT_MS=30000`、`AI_MAX_CONCURRENCY=3`、`AI_MAX_OUTPUT_TOKENS=1024`：限制等待、同時請求與輸出。
- 輸入上限 16000 字元，instructions 上限 8000 字元。
- provider 錯誤轉為固定錯誤代碼，不回傳供應商診斷與金鑰；不自動重試付費生成。
- 多供應商透過 AiProvider adapter 擴充，不讓業務綁定 SDK。

目前的限制是單一程序內併發，尚無跨 replica 限流、租戶額度、持久化任務、串流、RAG、檔案理解與審計資料庫。對外提供 AI 前需先完成身分與授權、成本限制及資料政策。

## 驗證

前端：

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright 在 3100 啟動 production standalone server，涵蓋階層與手機導覽、主題保存、JSON 字典、錯誤復原、manifest、離線提示、帳號表單、資料表互動及窄螢幕排版。

後端：

```powershell
npm run typecheck
npm run format:check
npm test
npm run build
```

AI 測試完全使用假供應商與假的 fetch，不需金鑰、不產生費用。格式修正各自執行 `npm run format`。

## 延伸與協作

- 新增頁面時在 `src/config/navigation.ts` 登記導覽；共用寬度由 AdminShell 管理，不在每頁加入不同最大寬度。
- 新增業務模組放進 frontend/src/features 與 backend/src/modules，透過契約整合，禁止跨專案匯入內部原始碼。
- 共通模組盤點與建議順序見 [模組盤點](docs/module-inventory.md)。規劃項目不代表已實作。
- 詳細原則見根目錄、前端、後端的 AGENTS.md。
- 經使用者授權後，commit 使用 `npx @canis22788/git-czx@latest --lang zh-TW`，訊息包含 type、功能 scope、中文 subject 與中文 body；scope 不用專案名稱。

使用者 CRUD 使用 Dialog 表單、詳細資料與 AlertDialog 刪除確認。姓名與部門必填，電子郵件需符合格式且不可重複；取消編輯不變更資料。所有操作更新本機保存的資料，首次使用提供 12 筆初始假資料，不建立帳號或寫入後端。

## 完整頁面流程

各頁的可用操作、資料保存與授權邊界請見 [頁面功能盤點](docs/page-readiness.md)。本次提供可保存假資料的完整前端流程，尚未實作登入與後端授權。
