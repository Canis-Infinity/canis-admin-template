"use client"
import { useState } from "react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
const modules = [
  { id: "users", label: "使用者" },
  { id: "dictionaries", label: "字典設定" },
  { id: "reports", label: "報表" },
  { id: "ai", label: "AI 作業" },
]
const actions = [
  { id: "read", label: "檢視" },
  { id: "create", label: "新增" },
  { id: "update", label: "編輯" },
  { id: "delete", label: "刪除" },
]
const allKeys = modules.flatMap((module) =>
  actions.map((action) => `${module.id}:${action.id}`)
)
const roles = [
  { value: "admin", label: "系統管理員" },
  { value: "editor", label: "專案編輯者" },
  { value: "viewer", label: "唯讀檢視者" },
]
const initial: Record<string, string[]> = {
  admin: allKeys,
  editor: allKeys.filter((key) => !key.endsWith(":delete")),
  viewer: allKeys.filter((key) => key.endsWith(":read")),
}
export function PermissionsDemo() {
  const [role, setRole] = useState("editor")
  const [saved, setSaved] = useState(initial)
  const [drafts, setDrafts] = useState(initial)
  const [message, setMessage] = useState("")
  const selected = drafts[role]
  const dirty =
    selected.length !== saved[role].length ||
    selected.some((key) => !saved[role].includes(key))
  function toggle(keys: string[], checked: boolean) {
    setDrafts((previous) => ({
      ...previous,
      [role]: checked
        ? Array.from(new Set([...previous[role], ...keys]))
        : previous[role].filter((key) => !keys.includes(key)),
    }))
    setMessage("")
  }
  function selection(keys: string[]) {
    const count = keys.filter((key) => selected.includes(key)).length
    return {
      checked: count === keys.length,
      indeterminate: count > 0 && count < keys.length,
    }
  }
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>角色與權限</CardTitle>
          <Badge variant="secondary">本機示範</Badge>
        </div>
        <CardDescription>
          角色與權限皆為假資料，儲存僅保留於此頁記憶體，重新整理即還原。此設定不影響實際存取權限。
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Select
            items={roles}
            value={role}
            onValueChange={(value) => {
              if (value) setRole(value)
              setMessage("")
            }}
          >
            <SelectTrigger aria-label="選擇角色">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {roles.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-sm text-muted-foreground">
            已選取 {selected.length} 項，共 {allKeys.length} 項
          </p>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>
                <div className="flex items-center gap-2">
                  <Checkbox
                    aria-label="全部權限"
                    {...selection(allKeys)}
                    onCheckedChange={(checked) => toggle(allKeys, checked)}
                  />
                  模組
                </div>
              </TableHead>
              {actions.map((action) => (
                <TableHead key={action.id}>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      aria-label={`全部${action.label}權限`}
                      {...selection(
                        modules.map((module) => `${module.id}:${action.id}`)
                      )}
                      onCheckedChange={(checked) =>
                        toggle(
                          modules.map((module) => `${module.id}:${action.id}`),
                          checked
                        )
                      }
                    />
                    {action.label}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {modules.map((module) => (
              <TableRow key={module.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      aria-label={`${module.label}全部權限`}
                      {...selection(
                        actions.map((action) => `${module.id}:${action.id}`)
                      )}
                      onCheckedChange={(checked) =>
                        toggle(
                          actions.map((action) => `${module.id}:${action.id}`),
                          checked
                        )
                      }
                    />
                    {module.label}
                  </div>
                </TableCell>
                {actions.map((action) => (
                  <TableCell key={action.id}>
                    <Checkbox
                      aria-label={`${module.label}：${action.label}`}
                      checked={selected.includes(`${module.id}:${action.id}`)}
                      onCheckedChange={(checked) =>
                        toggle([`${module.id}:${action.id}`], checked)
                      }
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-3">
        <Button
          disabled={!dirty}
          onClick={() => {
            setSaved((previous) => ({ ...previous, [role]: [...selected] }))
            setMessage("已套用至本機示範，沒有寫入伺服器。")
          }}
        >
          儲存示範設定
        </Button>
        <Button
          variant="outline"
          disabled={!dirty}
          onClick={() => {
            setDrafts((previous) => ({ ...previous, [role]: [...saved[role]] }))
            setMessage("已捨棄未儲存的變更。")
          }}
        >
          捨棄變更
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {message || (dirty ? "有尚未儲存的變更" : "設定未變更")}
        </p>
      </CardFooter>
    </Card>
  )
}
