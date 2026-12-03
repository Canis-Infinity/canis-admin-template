"use client"
import { useState } from "react"
import { taskSchema, type Task } from "@/features/tasks"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
export function TaskDialog({
  task,
  onClose,
  onSave,
}: {
  task: Task | null
  onClose: () => void
  onSave: (task: Task) => string | null
}) {
  const [value, setValue] = useState<Task>(
    task ?? { id: "", name: "", owner: "", status: "待處理", priority: "一般" }
  )
  const [error, setError] = useState("")
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{task ? "編輯作業" : "新增作業"}</DialogTitle>
          <DialogDescription>作業資料保存在目前瀏覽器。</DialogDescription>
        </DialogHeader>
        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            const parsed = taskSchema.safeParse(value)
            if (!parsed.success) {
              setError(parsed.error.issues[0].message)
              return
            }
            const failure = onSave(parsed.data)
            if (failure) setError(failure)
            else onClose()
          }}
        >
          {(["name", "owner"] as const).map((key) => (
            <div key={key} className="space-y-2">
              <Label htmlFor={`task-${key}`}>
                {key === "name" ? "作業名稱" : "負責人"}
              </Label>
              <Input
                id={`task-${key}`}
                value={value[key]}
                onChange={(event) =>
                  setValue((previous) => ({
                    ...previous,
                    [key]: event.target.value,
                  }))
                }
              />
            </div>
          ))}
          {(
            [
              {
                key: "status",
                label: "作業狀態",
                options: ["待處理", "處理中", "已完成"],
              },
              {
                key: "priority",
                label: "優先程度",
                options: ["一般", "高", "低"],
              },
            ] as const
          ).map((field) => (
            <div key={field.key} className="space-y-2">
              <Label>{field.label}</Label>
              <Select
                value={value[field.key]}
                onValueChange={(next) => {
                  if (next)
                    setValue((previous) => ({ ...previous, [field.key]: next }))
                }}
              >
                <SelectTrigger aria-label={field.label}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {field.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              取消
            </DialogClose>
            <Button type="submit">儲存作業</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
