"use client"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import {
  useAccessData,
  effectivePermissions,
  PermissionSummary,
} from "@/features/access-control"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { userSchema, type DemoUser, type UserValues } from "./user-model"
export type UserDialogState =
  { mode: "create" } | { mode: "edit" | "view"; user: DemoUser }
export function UserDialog({
  state,
  onClose,
  onSave,
}: {
  state: UserDialogState
  onClose: () => void
  onSave: (values: UserValues, id?: string) => string | null
}) {
  const { data } = useAccessData()
  const user = state.mode === "create" ? undefined : state.user
  const [values, setValues] = useState<UserValues>(
    user ?? {
      name: "",
      email: "",
      department: "",
      status: "啟用",
      roleIds: data.roles.some((role) => role.id === "viewer")
        ? ["viewer"]
        : [],
    }
  )
  const [errors, setErrors] = useState<
    Partial<Record<keyof UserValues, string>>
  >({})
  const [saveError, setSaveError] = useState("")
  const readOnly = state.mode === "view"
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent
        className={`max-h-[90dvh] ${readOnly ? "flex flex-col overflow-hidden sm:max-w-2xl" : "overflow-y-auto sm:max-w-lg"}`}
      >
        <DialogHeader className="shrink-0">
          <DialogTitle>
            {state.mode === "create"
              ? "新增使用者"
              : readOnly
                ? "使用者詳細資料"
                : "編輯使用者"}
          </DialogTitle>
          <DialogDescription>
            {readOnly
              ? "檢視成員資訊、指派角色與有效權限。"
              : "填寫成員資訊並指派角色，資料將保存在此瀏覽器。"}
          </DialogDescription>
        </DialogHeader>
        {readOnly && user ? (
          <>
            <div className="min-h-0 space-y-4 overflow-y-auto">
              <div className="flex items-center gap-4 rounded-lg bg-muted/50 p-4">
                <div className="min-w-0 flex-1">
                  <p className="text-xl font-semibold break-words">
                    {user.name}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {user.id}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    user.status === "啟用"
                      ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                      : ""
                  }
                >
                  {user.status}
                </Badge>
              </div>
              <dl className="grid gap-4 py-2 sm:grid-cols-2">
                {[
                  ["電子郵件", user.email],
                  ["部門", user.department],
                ].map(([label, value]) => (
                  <div key={label} className="min-w-0 space-y-1">
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-sm break-words">{value}</dd>
                  </div>
                ))}
              </dl>
              <section className="space-y-3 border-t pt-4">
                <h3 className="font-medium">指派角色</h3>
                <div className="flex flex-wrap gap-2">
                  {user.roleIds.map((id) => (
                    <Badge key={id} variant="outline">
                      {data.roles.find((role) => role.id === id)?.name}
                    </Badge>
                  ))}
                </div>
              </section>
              <section className="space-y-3 border-t pt-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-medium">有效權限</h3>
                  <span className="text-xs text-muted-foreground">
                    {effectivePermissions(user, data.roles).length} 項權限
                  </span>
                </div>
                {user.status === "停用" && (
                  <p className="text-sm text-muted-foreground">
                    使用者已停用，有效權限為零。
                  </p>
                )}
                <PermissionSummary
                  permissions={effectivePermissions(user, data.roles)}
                />
              </section>
            </div>
            <DialogFooter className="shrink-0">
              <DialogClose render={<Button variant="outline" />}>
                關閉
              </DialogClose>
            </DialogFooter>
          </>
        ) : (
          <form
            noValidate
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault()
              const parsed = userSchema.safeParse(values)
              if (!parsed.success) {
                const next: Partial<Record<keyof UserValues, string>> = {}
                for (const issue of parsed.error.issues) {
                  const field = issue.path[0] as keyof UserValues
                  next[field] ??= issue.message
                }
                setErrors(next)
                setSaveError("")
                return
              }
              setErrors({})
              const error = onSave(parsed.data, user?.id)
              if (error) {
                setSaveError(error)
                return
              }
              onClose()
            }}
          >
            {user && (
              <p className="text-sm text-muted-foreground">編號：{user.id}</p>
            )}
            {(
              [
                { key: "name", label: "姓名", type: "text" },
                { key: "email", label: "電子郵件", type: "email" },
                { key: "department", label: "部門", type: "text" },
              ] as const
            ).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label htmlFor={`user-${field.key}`}>{field.label}</Label>
                <Input
                  id={`user-${field.key}`}
                  type={field.type}
                  required
                  maxLength={field.key === "email" ? 254 : 50}
                  value={values[field.key]}
                  aria-invalid={!!errors[field.key]}
                  aria-describedby={
                    errors[field.key] ? `user-${field.key}-error` : undefined
                  }
                  onChange={(event) => {
                    setValues((previous) => ({
                      ...previous,
                      [field.key]: event.target.value,
                    }))
                    setErrors((previous) => ({
                      ...previous,
                      [field.key]: undefined,
                    }))
                    setSaveError("")
                  }}
                />
                {errors[field.key] && (
                  <p
                    id={`user-${field.key}-error`}
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {errors[field.key]}
                  </p>
                )}
              </div>
            ))}
            <div className="space-y-2">
              <Label htmlFor="user-status">狀態</Label>
              <Select
                value={values.status}
                onValueChange={(value) => {
                  if (value === "啟用" || value === "停用")
                    setValues((previous) => ({ ...previous, status: value }))
                }}
              >
                <SelectTrigger id="user-status" className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="啟用">啟用</SelectItem>
                  <SelectItem value="停用">停用</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <fieldset className="space-y-2">
              <legend className="mb-2 text-sm font-medium">
                指派角色（至少一項）
              </legend>
              {data.roles.map((role) => (
                <div key={role.id} className="flex items-center gap-2">
                  <Checkbox
                    id={`user-role-${role.id}`}
                    checked={values.roleIds.includes(role.id)}
                    onCheckedChange={(checked) =>
                      setValues((previous) => ({
                        ...previous,
                        roleIds: checked
                          ? [...previous.roleIds, role.id]
                          : previous.roleIds.filter((id) => id !== role.id),
                      }))
                    }
                  />
                  <Label htmlFor={`user-role-${role.id}`}>{role.name}</Label>
                </div>
              ))}
              {errors.roleIds && (
                <p role="alert" className="text-sm text-destructive">
                  {errors.roleIds}
                </p>
              )}
            </fieldset>
            {saveError && (
              <p role="alert" className="text-sm text-destructive">
                {saveError}
              </p>
            )}
            <DialogFooter>
              <DialogClose render={<Button type="button" variant="outline" />}>
                取消
              </DialogClose>
              <Button type="submit">
                {state.mode === "create" ? "新增" : "儲存變更"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
