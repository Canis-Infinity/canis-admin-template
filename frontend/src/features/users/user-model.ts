import { z } from "zod"
export const userSchema = z.object({
  name: z.string().trim().min(1, "請輸入姓名").max(50, "姓名最多 50 字"),
  email: z.string().trim().pipe(z.email("請輸入有效的電子郵件")),
  department: z.string().trim().min(1, "請輸入部門").max(50, "部門最多 50 字"),
  status: z.enum(["啟用", "停用"]),
})
export type UserValues = z.infer<typeof userSchema>
export type DemoUser = UserValues & { id: string }
export const initialMembers: DemoUser[] = [
  "王小明",
  "李佳蓉",
  "陳志偉",
  "林怡君",
  "張育誠",
  "黃雅婷",
  "吳柏翰",
  "劉欣怡",
  "蔡承恩",
  "楊子晴",
  "許家豪",
  "鄭詠心",
].map((name, index) => ({
  id: `USR-${String(index + 1).padStart(3, "0")}`,
  name,
  email: `member${index + 1}@example.com`,
  department: ["資訊服務", "行政管理", "專案執行"][index % 3],
  status: index % 5 === 4 ? "停用" : "啟用",
}))
