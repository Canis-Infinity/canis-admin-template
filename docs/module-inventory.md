# 既有專案共通模組盤點

盤點日期：2026-12-03。以使用者指定的八個專案根目錄為範圍，唯讀檢視前端路由、頁面名稱、後端 controller 與模組目錄；不是完整功能驗收或安全稽核。下列「觀察」代表原始碼中可見入口，不保證每個入口目前都已部署或啟用。沒有讀取環境檔、密鑰或複製業務資料。

## 各專案觀察

| 專案           | 明確可見的共通能力                                                             | 特定業務能力                                     | 主要證據                                                                                                   |
| -------------- | ------------------------------------------------------------------------------ | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| XR-Learning    | 帳號、角色、帳號審核、JSON 字典、系統設定、事件紀錄                            | 訓練、教室預約、軟體版本、授權、啟動器與即時房間 | vue/src/router/index.js；django/api/account.py、roles_manage.py、dictionary_manage.py、event_logs.py       |
| AI 新聞監控    | 帳號、角色、字典、通知、事件紀錄、上傳、統計、流程監控                         | 頻道、關鍵字、主題、影像辨識紀錄與影音牆         | vue/src/router/index.js；django/api/pipeline.py、notification.py、upload.py                                |
| 工館圖台       | 身分驗證、資料匯入、日誌查詢、統計儀表板                                       | 地圖圖層、管線、檢測、風險與道路施工             | icpgis_fe/src/router/index.ts；icpgis_be/controllers；logs_viewer/app/api/logs                             |
| 化學品擴散模擬 | 帳號、角色、企業、字典、操作及 API 日誌、批次工作紀錄                          | 化學品、氣象、擴散模擬、方案與分組               | front_app/src/router/index.js，含 dictionary_setting、event_log、core_api_access_log、batch_simulation_log |
| 海巡知識管理   | 帳號、角色、部門、基本設定、公告、通知、事件紀錄、統計、分類、標籤與留言       | 知識文章、FAQ、問答、收藏與資料同步              | cgics-kmp-fe/src/router/index.ts；cgics-kmp-be/Controllers                                                 |
| 特登           | 帳號、角色、單位、鎖定帳號、字典、操作紀錄、常用語、連結、匯出                 | 工廠、化學品、緊急應變、巡檢與報告               | idacf-fe/src/app/portal；src/app/api/export/inspection-report；idacf-be/api                                |
| 衛星異地訓練   | 帳號、角色、組織、公告、系統設定、日誌、系統監控、儀表板、使用者匯入           | 訓練、班級、課程、成績、回饋與 Unity 整合        | backend/src/Vr5gRstip.Api/Controllers；Importing/UserImportFileParser.cs                                   |
| 離岸風電       | 帳號、審核、單位、角色、稽核、公告、系統統計與監控；另一子系統另有簡訊與常用語 | 風場、船舶、告警、地圖、災情通報與應變專案       | owimer/frontend/app/routes.ts；owpsmsars/frontend/app/routes.ts；owimer/backend/Controllers                |

第八個路徑包含多個子專案，本次主要看 owimer 與 owpsmsars 的網頁路由及後端 controller；沒有把 Flutter 行動端視為另一個樣本。工館偏圖台，不能因其他專案有帳號後臺就宣稱工館也有完整角色維護頁。

## 建議納入通用範本的能力

以下是依觀察推導的規劃，不等於本次全部實作。

| 優先級 | 模組                     | 建議責任與邊界                                                   | 本次狀態                                      |
| ------ | ------------------------ | ---------------------------------------------------------------- | --------------------------------------------- |
| P0     | 共用版型與頁面狀態       | 側邊欄、麵包屑、主題、手機操作、loading、404、5XX                | 已實作                                        |
| P0     | JSON 字典與系統設定      | 唯一鍵值、分類、說明、JSON 驗證；機密另走 secret 管理            | 已有本機示範，尚無 API                        |
| P0     | 部署與維運基礎           | 獨立容器、環境驗證、健康檢查、日誌與 CI 驗證                     | 已有容器與 health，尚無集中日誌與 CI pipeline |
| P1     | 帳號與組織               | 使用者、部門、單位、停用、匯入；不要綁定特定公司組織樹           | 僅使用者預留頁，依需求暫不實作登入與權限      |
| P1     | 身分與操作授權           | session、角色、操作權限、資源範圍；以後端檢查為準                | 明確延期，不以資料夾作授權                    |
| P1     | 稽核紀錄                 | 操作者、操作、目標、時間、request ID、結果與遮罩；與技術日誌分離 | 尚未實作                                      |
| P1     | 附件與匯入匯出           | 檔案大小與類型、下載授權、匯入驗證、錯誤報告                     | 保留基礎 UI，尚無檔案服務                     |
| P1     | 通知與公告               | 站內通知、公告、寄送紀錄；Email、簡訊由 adapter 提供             | 尚未實作                                      |
| P1     | 背景工作                 | 長任務、排程、狀態、失敗重試、取消；供匯入、報表與 AI 共用       | 尚未實作                                      |
| P1     | AI 基礎能力              | 供應商 adapter、輸入與成本限制、逾時、用量契約                   | 已有文字生成基礎，不公開 endpoint             |
| P2     | 系統監控與統計           | 技術指標、工作狀態、服務健康；業務統計由各業務模組提供           | 僅 health 與範本總覽                          |
| P2     | 常用語、分類、標籤、連結 | 可重用管理模式；不強迫所有資料塞入 JSON 字典                     | 尚未實作                                      |
| P2     | 多語系與個人偏好         | 顯示語言、主題、欄位偏好；與後端設定分開                         | 已有主題，尚無多語系                          |

## 不應直接放入核心的業務

地圖與 GIS、化學品與擴散模型、船舶與風場、VR 教室與訓練、新聞辨識管線、災情通報、工廠巡檢都應是選配業務模組。核心可以提供檔案、任務、稽核與通知介面，但不能反向依賴這些業務。

「AI」也不是一個萬用聊天頁。新聞專案偏辨識管線，未來可能有圖片、影片、長時間任務與模型結果查詢；本次的文字生成 adapter 只是第一個能力。建議後續依實際需求分開 TextGeneration、Vision、Embedding 等契約，再接背景工作與用量管理，不把所有供應商格式塞進同一個自由 JSON 參數。

## 字典檔的具體對照

直接參考 XR-Learning 的 vue/src/components/page/account_manage/dictionary_setting.vue 與 django/api/serializer/dictionary_manage_serializer.py：

- 左側依 category 分組、搜尋 keystr 與說明。
- 右側編輯 keystr、category、description、jsonvalue。
- 新增後 keystr 不可改；JSON 需能被解析，不能是空字串。
- 共用設定允許任意合法 JSON，不限於 label、value 陣列。

新範本保留相同語意，改為 TypeScript schema 與可替換的本機儲存邊界。沒有照搬既有專案的 API、認證流程或資料庫模型。

## 建議實作順序

1. 完成本次版型、JSON 字典示範、PWA、部署與 AI 基礎。
2. 選定資料庫與 API 契約，先把字典改為持久化服務，加入更新衝突處理與稽核。
3. 在使用者授權下一階段後，再做帳號、組織、登入與操作權限。
4. 加入檔案、背景工作與通知，讓報表、匯入與 AI 重用基礎能力。
5. 依專案選配 GIS、訓練、辨識、應變等業務，不使範本核心依賴特定客戶。

## 可追溯來源

所有路徑相對於使用者提供的各專案根目錄；本文件只記錄模組名稱與推論，不包含客戶資料。

- XR-Learning：vue/src/router/index.js；vue/src/components/page/account_manage/dictionary_setting.vue；django/api。
- 新聞監控：vue/src/router/index.js；django/api。
- 工館：icpgis_fe/src/router/index.ts；icpgis_be/controllers；logs_viewer/app/api/logs。
- 擴散模擬：front_app/src/router/index.js。
- 海巡：cgics-kmp-fe/src/router/index.ts；cgics-kmp-be/Controllers。
- 特登：idacf-fe/src/app/portal；idacf-fe/src/app/api/export/inspection-report；idacf-be/api。
- 衛星訓練：backend/src/Vr5gRstip.Api/Controllers；backend/src/Vr5gRstip.Api/Importing。
- 離岸風電：owimer/frontend/app/routes.ts；owpsmsars/frontend/app/routes.ts；owimer/backend/Controllers。
