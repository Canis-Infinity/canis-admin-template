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

登入、註冊與忘記密碼僅有示範畫面與欄位驗證，沒有帳號驗證、授權與業務 API。使用者頁為支援搜尋、分頁與本機 CRUD 的假資料列表，總覽包含明確標示的示範圖表。503 是共用預覽，不是維護模式開關。AI 金鑰不得放在 NEXT_PUBLIC 環境變數或字典中。

## 範例頁與配色

- 帳號：`/login`、`/register`、`/forgot-password`。共用 AuthForm，僅在記憶體驗證，不送出請求或保存輸入資料。
- 元件總覽：`/components/gallery`，包含進度、日曆、通知、頭像、QR Code、按鈕與載入骨架。
- Data Table：`/components/data-table`，包含排序、搜尋、狀態篩選、勾選、欄位顯示、每頁筆數、明細與分頁。
- Data Grid：`/components/data-grid`，使用 Dice UI，包含 300 筆虛擬捲動資料、儲存格編輯、復原、搜尋與欄位設定。
- 輸入與上傳：`/components/inputs`，包含 Combobox、標籤、單選、多選、滑桿、驗證碼與檔案預覽；檔案保存在瀏覽器 IndexedDB，可下載及移除。
- 提示與互動：`/components/feedback`，包含 Alert、Toast、Dialog、AlertDialog、Sheet、Drawer、Popover 與官方 Pagination。
- 既有範例：`/components/charts`、`/components/tables`、`/components/forms`。示範資料與互動在 features/examples，與實際業務隔離。
- 分頁統一組合既有 shadcn Pagination 元件，保留原生外觀，提供目前頁面、邊界停用與省略頁碼。
- 虛擬網格透過 useVirtualWindow 將 TanStack Virtual 核心的變動轉成 useSyncExternalStore 快照，依實際位置與尺寸比較更新，避免 React Compiler 快取可變實例及重複通知造成更新迴圈。
- 主要操作使用 Button 預設主題色；次要操作使用 outline 或 ghost；刪除使用 destructive。
- Badge 只表達分類或狀態，採 secondary、outline 或官方建議的明暗語意色，不偽裝為按鈕。
- 全站應用程式控制項沿用現有 UI 元件。不得用手寫 HTML 樣式重建已提供的控制項，也不得覆蓋元件原生動畫。

## 新增示範與來源

- 使用者頁 `/users` 提供 12 位虛構成員，電子郵件使用 example.com，支援搜尋、狀態篩選、分頁與本機 CRUD。
- 權限頁 `/permissions` 提供三種示範角色及模組與操作矩陣，支援角色新增、編輯、刪除、全選、部分選取及取消編輯。資料保存於目前瀏覽器，重新整理後保留，不代表正式授權，也不透過資料夾判斷權限。
- 圖表頁包含面積、長條、圓餅、甜甜圈、雷達、放射狀長條與折線圖；新增圖表沿用 [shadcn 官方範例](https://ui.shadcn.com/charts)，來源 URL 記錄在各檔案頂端，僅調整本機匯入路徑與中文示範文案。
- Drawer 使用 [shadcn Base UI 官方組合](https://ui.shadcn.com/docs/components/base/drawer)，保留原生滑動、動畫與焦點管理。
- QR Code 使用 [Dice UI 官方組合](https://diceui.com/docs/components/qr-code) 的 QRCode 與 QRCodeSvg，以 margin 設定留白，避免在固定尺寸的 SVG 容器再加 padding 造成偏移。
- 共用分頁組合位於 components/shared/data-pagination.tsx，供資料表範例與使用者頁共同使用，避免業務 feature 相互依賴。

使用者 CRUD 使用 Dialog 表單、詳細資料與 AlertDialog 刪除確認。姓名與部門必填，電子郵件需符合格式且不可重複；取消編輯不變更資料。所有操作更新本機保存的資料，首次使用提供 12 筆初始假資料，不建立帳號或寫入後端。

詳細頁面流程、儲存鍵值、角色限制與接入後端方式請見 [頁面功能盤點](../docs/page-readiness.md)。新增操作統一放在使用者與角色頁的標題右側。

## 媒體展示

- `/components/media-player`：Dice UI 影片與音訊播放器，提供播放、暫停、進度、音量、倍速及影片全螢幕控制。
- `/components/carousel`：shadcn/ui 圖片輪播與多卡片輪播，支援箭頭、拖曳、鍵盤與響應式排列。
- 素材位於 `public/demo-media`，來源見該目錄 README。播放與輪播狀態不保存，頁面不自動播放。
