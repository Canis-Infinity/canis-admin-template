"use client"
import { useState } from "react"
import { PageHeading } from "@/components/shared/page-heading"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import { toast } from "@/components/ui/toast"
import {
  useAccessData,
  type DemoUser,
  type UserValues,
} from "@/features/access-control"
import { UserDialog, type UserDialogState } from "./user-dialog"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { DataPagination } from "@/components/shared/data-pagination"
const statusItems = [
  { value: "all", label: "全部狀態" },
  { value: "啟用", label: "啟用" },
  { value: "停用", label: "停用" },
]
export function UsersDemo() {
  const access = useAccessData()
  const members = access.data.users
  const [dialog, setDialog] = useState<UserDialogState | null>(null)
  const [deleting, setDeleting] = useState<DemoUser | null>(null)
  function saveUser(values: UserValues, id?: string): string | null {
    const failure = access.saveUser(values, id)
    if (failure) return failure
    setQuery("")
    setStatus("all")
    setRoleFilter("all")
    setPage(1)
    toast.add({
      title: id ? "使用者已更新" : "使用者已新增",
      description: "角色指派與資料已保存於本機瀏覽器。",
    })
    return null
  }
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("all")
  const [roleFilter, setRoleFilter] = useState("all")
  const [page, setPage] = useState(1)
  const filtered = members.filter(
    (member) =>
      (status === "all" || member.status === status) &&
      (roleFilter === "all" || member.roleIds.includes(roleFilter)) &&
      Object.values(member)
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase())
  )
  const count = Math.max(1, Math.ceil(filtered.length / 5))
  const current = Math.min(page, count)
  return (
    <>
      <PageHeading
        title="使用者"
        description="集中管理團隊成員、角色指派與有效權限。"
      >
        {" "}
        <div>
          <Button onClick={() => setDialog({ mode: "create" })}>
            <Plus />
            新增使用者
          </Button>
        </div>
      </PageHeading>
      <Card>
        <CardHeader>
          <CardTitle>團隊成員</CardTitle>
          {access.error && (
            <p role="alert" className="text-sm text-destructive">
              {access.error}
            </p>
          )}
          <CardDescription>
            提供新增、檢視、編輯與刪除假資料，保存在目前瀏覽器，與角色設定共用資料。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-0 flex-1 space-y-2">
              <Label htmlFor="user-search">搜尋使用者</Label>
              <Input
                id="user-search"
                placeholder="搜尋姓名、電子郵件或部門…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setPage(1)
                }}
              />
            </div>
            <Select
              items={statusItems}
              value={status}
              onValueChange={(value) => {
                setStatus(value ?? "all")
                setPage(1)
              }}
            >
              <SelectTrigger aria-label="使用者狀態">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusItems.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select
              items={[
                { value: "all", label: "全部角色" },
                ...access.data.roles.map((role) => ({
                  value: role.id,
                  label: role.name,
                })),
              ]}
              value={roleFilter}
              onValueChange={(value) => {
                setRoleFilter(value ?? "all")
                setPage(1)
              }}
            >
              <SelectTrigger aria-label="使用者角色篩選">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部角色</SelectItem>
                {access.data.roles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>成員</TableHead>
                <TableHead>電子郵件</TableHead>
                <TableHead>部門</TableHead>
                <TableHead>狀態</TableHead>
                <TableHead>角色</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.slice((current - 1) * 5, current * 5).map((member) => (
                <TableRow key={member.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{member.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {member.id}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{member.email}</TableCell>
                  <TableCell>{member.department}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={
                        member.status === "啟用"
                          ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                          : undefined
                      }
                    >
                      {member.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {member.roleIds.map((id) => (
                        <Badge key={id} variant="secondary">
                          {access.data.roles.find((role) => role.id === id)
                            ?.name ?? "角色已移除"}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-label={`檢視 ${member.name}`}
                        onClick={() =>
                          setDialog({ mode: "view", user: member })
                        }
                      >
                        檢視
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-label={`編輯 ${member.name}`}
                        onClick={() =>
                          setDialog({ mode: "edit", user: member })
                        }
                      >
                        編輯
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-label={`刪除 ${member.name}`}
                        onClick={() => setDeleting(member)}
                      >
                        刪除
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-muted-foreground"
                  >
                    沒有符合條件的使用者。
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        <CardFooter className="flex flex-wrap justify-between gap-4">
          <p role="status" className="text-sm text-muted-foreground">
            共 {filtered.length} 位成員
          </p>
          <DataPagination page={current} count={count} onChange={setPage} />
        </CardFooter>
      </Card>
      {dialog && (
        <UserDialog
          state={dialog}
          onClose={() => setDialog(null)}
          onSave={saveUser}
        />
      )}
      <AlertDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>刪除使用者？</AlertDialogTitle>
            <AlertDialogDescription>
              確定從本機示範資料移除「{deleting?.name}
              」？此操作不會刪除真實帳號，刪除後無法復原。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <Button
              variant="destructive"
              onClick={() => {
                if (!deleting) return
                if (access.deleteUser(deleting.id)) return
                setPage(current)
                setDeleting(null)
                toast.add({
                  title: "已刪除示範使用者",
                  description: "已移除本機保存的使用者與角色指派。",
                })
              }}
            >
              確認刪除
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
