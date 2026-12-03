# 前端開發規範

遵循根目錄 AGENTS.md。本目錄是獨立 Next.js 應用程式。

## 分層與責任

- src/app：路由、metadata、頁面組裝、loading、error 與 not-found 邊界。
- src/features：特定業務的元件、schema 與流程。跨 feature 只能透過明確公開介面，不深層匯入另一 feature 的內部檔案。
- src/components/ui：現有 shadcn 與 Dice UI 基礎元件，不依賴業務、API 或路由。
- src/components/layout：共用版型、導覽、麵包屑與主題；不內嵌業務查詢。
- src/components/shared：跨頁面呈現元件；抽象必須有具體共用需求。
- src/lib：無業務歸屬的基礎工具；不變成全域業務狀態容器。
- src/config：導覽與網站設定；禁止放任何機密。
- 依賴方向是 app → features → 共用元件與工具。UI 底層不可反向匯入 features。

## 開發原則

- 預設使用 Server Component；需要狀態、事件或瀏覽器 API 的最小邊界才使用 use client。
- 保留既有 Base UI preset 與 CSS tokens。不能直接套用 Radix 的 asChild 範例；先確認元件 API。
- Tailwind v4 使用 CSS-first 設定；不可無理由加入 v3 config 與舊版 directives。
- @/* 對應 src/*。shadcn CSS 路徑必須是 src/app/globals.css。
- 重用專案內既有元件，但不要為單一功能載入整個元件庫。
- 表單提供 label、驗證與送出結果；對話框支援鍵盤、焦點管理與 Escape。
- 需驗證手機寬度、暗色模式、空資料與失敗狀態。避免水平溢位及只靠顏色傳遞資訊。
- 路由群組僅組合版型，不代表登入或權限。未來授權必須在後端或可信伺服器邊界落實。
- 字典頁目前採本機示範儲存；不得向使用者宣稱伺服器已保存。改為 API 時抽換資料邊界，不複製一份業務規則。
- Service worker 只快取公開離線提示。更改離線文件時更新 cache version；不無提示強制跳過等待更新。
- 搜尋引擎策略預設 noindex、nofollow，robots.txt 禁止抓取；不是存取控制機制。
- 不使用遠端字型作為建置必要依賴。品牌圖示來源在 public/icons/brand.svg，可執行 icons:generate 重建。

## 執行與檢查

在 frontend 內執行 npm 指令。npm ci 安裝、npm run dev 開發。
依序執行 npm run typecheck、npm run lint、npm run format:check、npm run build。
互動驗證使用 npm run test:e2e，需先 build 並安裝 Playwright Chromium。
禁止為了讓 lint 通過而忽略整個 src；匯入的第三方來源若需例外，只能限縮至確定誤判的行並說明原因。

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## UI 元件與色彩規範

- 應用程式內按鈕、表單、選單、麵包屑、卡片、標籤、對話框、表格與圖表優先且統一使用現有 shadcn/ui、Dice UI 元件，不另造相同控制項。
- 修改頁面組裝與布局，不為單一頁面改寫整個基礎元件的樣式或行為；保留原生動畫、transition、鍵盤與焦點管理。
- 主要操作保留主題色，次要返回與輔助操作使用 outline、ghost；危險操作使用 destructive。不能全面去除主題色，也不能對所有文字與標籤套用主題色。
- Badge 只作狀態或分類；語意色必須包含深色模式，不能只靠顏色傳達狀態。
- Sidebar 的階層使用 Collapsible 與 SidebarMenuSub；導覽設定不代表權限。
- 帳號範例頁不可暗中加入真實登入、建立使用者、寄信、密碼保存與假成功訊息。接入後端需另有明確需求。
- 離線頁是獨立靜態文件，不依賴 React；此限制不適用於一般應用程式畫面。

## 可保存假資料與角色規則

- 使用者與角色透過 features/access-control 的公開介面共用同一份資料，不可在個別頁面複製角色集合或自行寫入。
- 新增的可保存示範資料使用 useDemoData、版本化 key 與 Zod 驗證。不能吞掉儲存失敗，不能在失敗時關閉編輯表單或顯示成功。
- 角色有成員時禁止刪除，保留系統管理員角色與至少一位啟用管理員。權限摘要為角色聯集，停用使用者顯示零有效權限。
- 以上是示範資料一致性規則，不是正式授權。不得根據資料夾名稱或本機資料建立可信任的權限邊界。
- 附件使用 IndexedDB，不將密碼、驗證碼與敏感登入資料保存至瀏覽器。
- 新增業務資料集合時，更新偏好設定的備份與重設範圍，以及 docs/page-readiness.md。
- 使用者與角色的新增操作放在 PageHeading 右側，列表卡片保留搜尋、篩選與資料。
