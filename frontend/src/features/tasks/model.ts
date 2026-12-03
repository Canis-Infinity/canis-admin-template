import { z } from "zod"
export const taskSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(1, "請輸入作業名稱").max(100),
  owner: z.string().trim().min(1, "請輸入負責人").max(50),
  status: z.enum(["待處理", "處理中", "已完成"]),
  priority: z.enum(["一般", "高", "低"]),
})
export const tasksSchema = z
  .array(taskSchema)
  .refine(
    (rows) => new Set(rows.map((row) => row.id)).size === rows.length,
    "作業編號重複"
  )
export type Task = z.infer<typeof taskSchema>
export const initialTasks: Task[] = Array.from({ length: 48 }, (_, i) => ({
  id: `TASK-${String(i + 1).padStart(3, "0")}`,
  name: [
    "更新網站基本資訊",
    "整理通知內容",
    "確認匯入資料",
    "檢查作業紀錄",
    "更新常見問題",
    "整理分類項目",
  ][i % 6],
  owner: ["王小明", "李佳蓉", "陳志偉"][i % 3],
  status: (["待處理", "處理中", "已完成"] as const)[i % 3],
  priority: (["一般", "高", "低"] as const)[i % 3],
}))
