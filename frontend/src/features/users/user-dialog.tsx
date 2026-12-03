"use client"
import { useState } from "react"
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
  const user = state.mode === "create" ? undefined : state.user
  const [values, setValues] = useState<UserValues>(
    user ?? { name: "", email: "", department: "", status: "啟用" }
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
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {state.mode === "create"
              ? "新增使用者"
              : readOnly
                ? "使用者詳細資料"
                : "編輯使用者"}
          </DialogTitle>
          <DialogDescription>
            本機假資料示範，不會建立真實帳號。重新整理後還原。
          </DialogDescription>
        </DialogHeader>
        {readOnly && user ? (
          <>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 text-sm">
              {[
                ["編號", user.id],
                ["姓名", user.name],
                ["電子郵件", user.email],
                ["部門", user.department],
                ["狀態", user.status],
              ].map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="break-words">{value}</dd>
                </div>
              ))}
            </dl>
            <DialogFooter>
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
