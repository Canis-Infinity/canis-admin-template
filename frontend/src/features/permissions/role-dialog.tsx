"use client"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  roleValuesSchema,
  type DemoRole,
  type RoleValues,
} from "@/features/access-control"
import { PermissionMatrix } from "./permission-matrix"
export function RoleDialog({
  role,
  onClose,
  onSave,
}: {
  role: DemoRole | null
  onClose: () => void
  onSave: (values: RoleValues, id?: string) => string | null
}) {
  const [values, setValues] = useState<RoleValues>(
    role ?? { name: "", description: "", permissions: [] }
  )
  const [error, setError] = useState("")
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{role ? "編輯角色" : "新增角色"}</DialogTitle>
          <DialogDescription>
            角色與使用者共用本機示範資料。權限變更會更新已指派使用者的有效權限摘要。
          </DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            const result = roleValuesSchema.safeParse(values)
            if (!result.success) {
              setError(result.error.issues[0].message)
              return
            }
            const failure = onSave(result.data, role?.id)
            if (failure) {
              setError(failure)
              return
            }
            onClose()
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="role-name">角色名稱</Label>
            <Input
              id="role-name"
              value={values.name}
              maxLength={50}
              required
              onChange={(event) =>
                setValues((previous) => ({
                  ...previous,
                  name: event.target.value,
                }))
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role-description">角色說明</Label>
            <Textarea
              id="role-description"
              maxLength={300}
              value={values.description}
              onChange={(event) =>
                setValues((previous) => ({
                  ...previous,
                  description: event.target.value,
                }))
              }
            />
          </div>
          <PermissionMatrix
            value={values.permissions}
            onChange={(permissions) =>
              setValues((previous) => ({ ...previous, permissions }))
            }
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              取消
            </DialogClose>
            <Button type="submit">儲存角色</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
