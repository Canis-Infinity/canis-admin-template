"use client"
import { useState } from "react"
import Link from "next/link"
import { PageHeading } from "@/components/shared/page-heading"
import {
  useAccessData,
  PermissionSummary,
  type DemoRole,
} from "@/features/access-control"
import { RoleDialog } from "./role-dialog"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@/components/ui/table"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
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
export function PermissionsDemo() {
  const { data, error, saveRole, deleteRole } = useAccessData()
  const [query, setQuery] = useState("")
  const [editing, setEditing] = useState<DemoRole | null | undefined>(undefined)
  const [deleting, setDeleting] = useState<DemoRole | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = data.roles.find((role) => role.id === selectedId)
  const assigned = deleting
    ? data.users.filter((user) => user.roleIds.includes(deleting.id))
    : []
  return (
    <>
      <PageHeading
        title="權限設定"
        description="管理角色、權限與使用者指派關係。"
      >
        <Button disabled={!!error} onClick={() => setEditing(null)}>
          新增角色
        </Button>
      </PageHeading>
      <div className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertTitle>資料無法使用</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Card>
          <CardHeader>
            <CardTitle>角色管理</CardTitle>
            <CardDescription>
              設定各角色可執行的操作，並檢視已指派的成員。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label htmlFor="role-search">搜尋角色</Label>
            <Input
              className="max-w-md"
              id="role-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜尋角色名稱或說明…"
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>角色</TableHead>
                  <TableHead>使用者</TableHead>
                  <TableHead>權限項目</TableHead>
                  <TableHead className="text-right">操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.roles
                  .filter((role) =>
                    `${role.name} ${role.description}`.includes(query.trim())
                  )
                  .map((role) => (
                    <TableRow key={role.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{role.name}</span>
                          {role.system && (
                            <Badge variant="secondary">系統保留</Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {role.description}
                        </p>
                      </TableCell>
                      <TableCell>
                        {
                          data.users.filter((user) =>
                            user.roleIds.includes(role.id)
                          ).length
                        }
                      </TableCell>
                      <TableCell>{role.permissions.length}</TableCell>
                      <TableCell>
                        <div className="flex justify-end gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            aria-label={`檢視 ${role.name}`}
                            onClick={() => setSelectedId(role.id)}
                          >
                            檢視
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={role.system || !!error}
                            aria-label={`編輯 ${role.name}`}
                            onClick={() => setEditing(role)}
                          >
                            編輯
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            disabled={role.system || !!error}
                            aria-label={`刪除 ${role.name}`}
                            onClick={() => setDeleting(role)}
                          >
                            刪除
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                {!data.roles.some((role) =>
                  `${role.name} ${role.description}`.includes(query.trim())
                ) && (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      沒有符合條件的角色。
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        {selected && (
          <Dialog
            open
            onOpenChange={(open) => {
              if (!open) setSelectedId(null)
            }}
          >
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle>{selected.name}</DialogTitle>
                <DialogDescription>
                  {selected.description || "檢視角色的權限與成員。"}
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">
                  {selected.permissions.length} 項權限
                </Badge>
                <Badge variant="outline">
                  {
                    data.users.filter((user) =>
                      user.roleIds.includes(selected.id)
                    ).length
                  }{" "}
                  位成員
                </Badge>
                {selected.system && <Badge variant="outline">系統保留</Badge>}
              </div>
              <section className="space-y-3">
                <h3 className="font-medium">角色權限</h3>
                <PermissionSummary permissions={selected.permissions} />
              </section>
              <section className="space-y-3 border-t pt-4">
                <h3 className="font-medium">指派成員</h3>
                <div className="flex flex-wrap gap-2">
                  {data.users
                    .filter((user) => user.roleIds.includes(selected.id))
                    .map((user) => (
                      <Badge key={user.id} variant="secondary">
                        {user.name}
                      </Badge>
                    ))}
                  {!data.users.some((user) =>
                    user.roleIds.includes(selected.id)
                  ) && (
                    <p className="text-sm text-muted-foreground">
                      尚未指派成員。
                    </p>
                  )}
                </div>
              </section>
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>
                  關閉
                </DialogClose>
                {!selected.system && (
                  <Button
                    disabled={!!error}
                    onClick={() => {
                      setEditing(selected)
                      setSelectedId(null)
                    }}
                  >
                    編輯角色
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
        {editing !== undefined && (
          <RoleDialog
            role={editing}
            onClose={() => setEditing(undefined)}
            onSave={(values, id) => {
              const failure = saveRole(values, id)
              if (!failure)
                toast.add({
                  title: "角色已儲存",
                  description: "使用者權限摘要已同步更新。",
                })
              return failure
            }}
          />
        )}
        <AlertDialog
          open={!!deleting}
          onOpenChange={(open) => {
            if (!open) setDeleting(null)
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>刪除角色？</AlertDialogTitle>
              <AlertDialogDescription>
                {assigned.length
                  ? `「${deleting?.name}」仍指派給 ${assigned.length} 位使用者，請先更換他們的角色。`
                  : `確定刪除「${deleting?.name}」？刪除後無法復原。`}
              </AlertDialogDescription>
            </AlertDialogHeader>
            {assigned.length > 0 && (
              <Button
                nativeButton={false}
                role="link"
                variant="outline"
                render={<Link href="/users" />}
              >
                前往使用者管理
              </Button>
            )}
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <Button
                variant="destructive"
                disabled={assigned.length > 0}
                onClick={() => {
                  if (deleting && !deleteRole(deleting.id)) {
                    setDeleting(null)
                    toast.add({ title: "角色已刪除" })
                  }
                }}
              >
                確認刪除角色
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </>
  )
}
