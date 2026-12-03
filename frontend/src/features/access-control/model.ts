import { z } from "zod"
export const userSchema = z.object({
  name: z.string().trim().min(1, "請輸入姓名").max(50, "姓名最多 50 字"),
  email: z.string().trim().pipe(z.email("請輸入有效的電子郵件")),
  department: z.string().trim().min(1, "請輸入部門").max(50, "部門最多 50 字"),
  status: z.enum(["啟用", "停用"]),
  roleIds: z.array(z.string()).min(1, "請至少選擇一個角色"),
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
  roleIds: [index === 0 ? "admin" : index % 3 === 1 ? "editor" : "viewer"],
}))

export const permissionModules = [
  { id: "users", label: "使用者" },
  { id: "roles", label: "角色權限" },
  { id: "dictionaries", label: "字典設定" },
  { id: "reports", label: "報表" },
  { id: "ai", label: "AI 作業" },
]
export const permissionActions = [
  { id: "read", label: "檢視" },
  { id: "create", label: "新增" },
  { id: "update", label: "編輯" },
  { id: "delete", label: "刪除" },
]
export const permissionKeys = permissionModules.flatMap((module) =>
  permissionActions.map((action) => `${module.id}:${action.id}`)
)
export const roleValuesSchema = z.object({
  name: z.string().trim().min(1, "請輸入角色名稱").max(50),
  description: z.string().trim().max(300),
  permissions: z
    .array(z.string())
    .refine(
      (keys) => keys.every((key) => permissionKeys.includes(key)),
      "包含未知的權限"
    ),
})
export type RoleValues = z.infer<typeof roleValuesSchema>
export type DemoRole = RoleValues & { id: string; system: boolean }
const roleSchema = roleValuesSchema.extend({
  id: z.string(),
  system: z.boolean(),
})
export const accessSchema = z
  .object({
    version: z.literal(1),
    users: z.array(userSchema.extend({ id: z.string() })),
    roles: z.array(roleSchema),
  })
  .superRefine((data, context) => {
    const fail = (message: string) =>
      context.addIssue({ code: "custom", message })
    if (
      new Set(data.roles.map((role) => role.id)).size !== data.roles.length ||
      new Set(data.roles.map((role) => role.name.toLowerCase())).size !==
        data.roles.length
    )
      fail("角色代碼或名稱重複")
    if (
      new Set(data.users.map((user) => user.id)).size !== data.users.length ||
      new Set(data.users.map((user) => user.email.toLowerCase())).size !==
        data.users.length
    )
      fail("使用者代碼或電子郵件重複")
    if (
      data.users.some((user) =>
        user.roleIds.some((id) => !data.roles.some((role) => role.id === id))
      )
    )
      fail("使用者包含不存在的角色")
    const admin = data.roles.find((role) => role.id === "admin")
    if (
      !admin?.system ||
      permissionKeys.some((key) => !admin.permissions.includes(key))
    )
      fail("系統管理員角色不可刪除或移除權限")
    if (
      !data.users.some(
        (user) => user.status === "啟用" && user.roleIds.includes("admin")
      )
    )
      fail("至少需要一位啟用的系統管理員")
  })
export type AccessData = z.infer<typeof accessSchema>
export const initialAccess: AccessData = {
  version: 1,
  users: initialMembers,
  roles: [
    {
      id: "admin",
      name: "系統管理員",
      description: "系統保留角色，擁有所有操作權限。",
      permissions: permissionKeys,
      system: true,
    },
    {
      id: "editor",
      name: "專案編輯者",
      description: "管理日常作業，不包含刪除權限。",
      permissions: permissionKeys.filter((key) => !key.endsWith(":delete")),
      system: false,
    },
    {
      id: "viewer",
      name: "唯讀檢視者",
      description: "僅能檢視資料。",
      permissions: permissionKeys.filter((key) => key.endsWith(":read")),
      system: false,
    },
  ],
}
export function effectivePermissions(user: DemoUser, roles: DemoRole[]) {
  if (user.status !== "啟用") return []
  return [
    ...new Set(
      roles
        .filter((role) => user.roleIds.includes(role.id))
        .flatMap((role) => role.permissions)
    ),
  ]
}
