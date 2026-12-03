import { z } from "zod"
export function isValidJson(value: string) {
  try {
    return JSON.parse(value) !== ""
  } catch {
    return false
  }
}
export const dictionarySchema = z.object({
  keystr: z.string().trim().min(1, "請輸入鍵值").max(50, "鍵值最多 50 字"),
  category: z.string().trim().min(1, "請輸入分類").max(50),
  description: z.string().trim().min(1, "請輸入說明").max(50),
  jsonvalue: z
    .string()
    .min(1, "請輸入 JSON 內容")
    .max(100000, "JSON 內容過長")
    .refine(isValidJson, "內容必須是有效 JSON，且不可為空字串"),
})
export const dictionariesSchema = z
  .array(dictionarySchema)
  .refine(
    (items) => new Set(items.map((item) => item.keystr)).size === items.length,
    "鍵值不可重複"
  )
export type Dictionary = z.infer<typeof dictionarySchema>
export const initialDictionaries: Dictionary[] = [
  {
    keystr: "site_settings",
    category: "系統設定",
    description: "網站基本資訊",
    jsonvalue: JSON.stringify(
      { name: "Admin Studio", language: "zh-Hant", timezone: "Asia/Taipei" },
      null,
      2
    ),
  },
  {
    keystr: "upload_settings",
    category: "系統設定",
    description: "檔案上傳設定",
    jsonvalue: JSON.stringify(
      {
        maxSizeMB: 10,
        allowedTypes: ["image/png", "image/jpeg", "application/pdf"],
      },
      null,
      2
    ),
  },
  {
    keystr: "order_status",
    category: "業務設定",
    description: "訂單狀態對照",
    jsonvalue: JSON.stringify(
      [
        { value: "pending", label: "待處理" },
        { value: "completed", label: "已完成" },
      ],
      null,
      2
    ),
  },
  {
    keystr: "notification_settings",
    category: "通知設定",
    description: "通知功能選項",
    jsonvalue: JSON.stringify(
      { emailEnabled: false, inAppEnabled: true },
      null,
      2
    ),
  },
]
