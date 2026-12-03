# Frontend

本目錄是獨立 Next.js App Router 應用程式。完整操作說明見 [根目錄 README](../README.md)，開發規則見 [AGENTS.md](AGENTS.md)。

## 開發與建置

```powershell
npm ci
npm run dev
```

本機 http://localhost:3000。正式模式：

```powershell
npm run build
npm start
```

start 腳本將 public 與 static 複製至 standalone 產物並啟動 server。可用 `npm start -- --port 3100` 指定埠。

## 結構與設計

src/app 組裝路由、metadata 與狀態邊界；features 放業務元件與 schema；components/ui 保留 shadcn 與 Dice UI 基礎元件。@/* 對應 src/*。

全站以 AdminShell 控制統一內容寬度與頁面間距。主要導覽與次要資訊採中性色，狀態使用 Badge 的語意色，避免暗色模式大量深藍文字。階層導覽使用 Sidebar、Collapsible 與 SidebarMenuSub，手機抽屜沿用 Sidebar 內建 Sheet，側邊欄保留過渡並尊重減少動態效果設定。

JSON 字典採分類樹加表單，資料模型是 keystr、category、description、jsonvalue。本機示範不連後端，鍵值不可修改。schema 與本機資料存取分離，之後可由 API repository 取代 use-dictionaries。

## PWA 與資產

`npm run icons:generate` 從 SVG 產生 favicon、Apple icon、192、512 與 maskable 圖示。Service worker 僅 production 啟用，且僅快取 offline.html。先完成一次上線載入，再斷網測試離線提示。

## 測試

```powershell
npm run typecheck
npm run lint
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
```

測試使用 3100，請避免其他服務占用。Playwright 報告、trace 與編譯產物不提交。

## 部署

```powershell
docker compose config --quiet
docker compose up -d --build
docker compose ps
```

只有 frontend service，不依賴另一套 Compose。FRONTEND_PORT 預設 3000，範例在 .env.example。正式環境由反向代理提供 HTTPS。健康檢查路徑是 /api/health。

## 已知邊界

登入、註冊與忘記密碼僅有示範畫面與欄位驗證，沒有帳號驗證、授權與業務 API。使用者頁為預留頁，總覽包含明確標示的示範圖表。503 是共用預覽，不是維護模式開關。AI 金鑰不得放在 NEXT_PUBLIC 環境變數或字典中。

## 範例頁與配色

- 帳號：`/login`、`/register`、`/forgot-password`。共用 AuthForm，僅在記憶體驗證，不送出請求或保存輸入資料。
- 元件：`/components/charts`、`/components/tables`、`/components/forms`。示範資料與互動在 features/examples，與實際業務隔離。
- 主要操作使用 Button 預設主題色；次要操作使用 outline 或 ghost；刪除使用 destructive。
- Badge 只表達分類或狀態，採 secondary、outline 或官方建議的明暗語意色，不偽裝為按鈕。
- 全站應用程式控制項沿用現有 UI 元件。不得用手寫 HTML 樣式重建已提供的控制項，也不得覆蓋元件原生動畫。
