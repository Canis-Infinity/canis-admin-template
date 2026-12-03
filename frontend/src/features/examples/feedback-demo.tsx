"use client"
import { useState } from "react"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/components/ui/toast"
import { DataPagination } from "@/components/shared/data-pagination"
export function FeedbackDemo() {
  const [confirm, setConfirm] = useState(false)
  const [page, setPage] = useState(1)
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>抽屜面板</CardTitle>
          <CardDescription>
            Drawer，支援底部展開、滑動手柄與鍵盤關閉
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Drawer showSwipeHandle>
            <DrawerTrigger render={<Button variant="outline" />}>
              開啟 Drawer
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>本週作業摘要</DrawerTitle>
                <DrawerDescription>
                  示範資料，查看完成進度與待辦事項。
                </DrawerDescription>
              </DrawerHeader>
              <div className="space-y-3 overflow-y-auto p-4 text-sm">
                <p>已完成 24 件作業，另有 6 件待處理。</p>
                <p className="text-muted-foreground">
                  可使用下方按鈕、Escape 或滑動手柄關閉抽屜。
                </p>
              </div>
              <DrawerFooter>
                <DrawerClose render={<Button />}>完成檢視</DrawerClose>
                <DrawerClose render={<Button variant="outline" />}>
                  關閉抽屜
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>提示訊息</CardTitle>
          <CardDescription>Alert 與 Toast</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <AlertTitle>一般提示</AlertTitle>
            <AlertDescription>
              資料仍保留在目前畫面，離開前請記得儲存。
            </AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertTitle>無法完成操作</AlertTitle>
            <AlertDescription>
              這是失敗提示範例，請檢查輸入內容後重試。
            </AlertDescription>
          </Alert>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() =>
                toast.add({
                  title: "儲存成功",
                  description: "這是通知範例，沒有寫入伺服器。",
                  type: "success",
                })
              }
            >
              成功通知
            </Button>
            <Button
              variant="outline"
              onClick={() =>
                toast.add({
                  title: "操作提示",
                  description: "可以關閉此通知或等待自動消失。",
                })
              }
            >
              一般通知
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>對話框</CardTitle>
          <CardDescription>Dialog 與 Alert Dialog</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              編輯名稱
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>編輯工作空間</DialogTitle>
                <DialogDescription>
                  範例表單，不會修改實際設定。
                </DialogDescription>
              </DialogHeader>
              <Label htmlFor="workspace-name">名稱</Label>
              <Input id="workspace-name" defaultValue="範本工作空間" />
              <DialogFooter>
                <DialogClose render={<Button variant="outline" />}>
                  取消
                </DialogClose>
                <DialogClose
                  render={
                    <Button
                      onClick={() => toast.add({ title: "編輯範例已完成" })}
                    />
                  }
                >
                  完成
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <AlertDialog open={confirm} onOpenChange={setConfirm}>
            <AlertDialogTrigger render={<Button variant="outline" />}>
              刪除確認範例
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>確定刪除這筆資料？</AlertDialogTitle>
                <AlertDialogDescription>
                  這是確認流程範例，不會刪除任何資料。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={() => {
                    setConfirm(false)
                    toast.add({ title: "刪除流程示範完成" })
                  }}
                >
                  確認刪除
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>側邊面板與浮層</CardTitle>
          <CardDescription>Sheet 與 Popover</CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>
              開啟詳細資料
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>作業詳細資料</SheetTitle>
                <SheetDescription>
                  在不離開列表的情況下查看資料。
                </SheetDescription>
              </SheetHeader>
              <div className="space-y-3 px-4 text-sm">
                <p>編號：TASK-001</p>
                <p>作業：更新網站基本資訊</p>
                <p>負責人：王小明</p>
              </div>
              <SheetFooter>
                <SheetClose render={<Button variant="outline" />}>
                  關閉
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>
              顯示說明
            </PopoverTrigger>
            <PopoverContent>
              <p className="text-sm font-medium">操作說明</p>
              <p className="mt-2 text-sm text-muted-foreground">
                浮層可承載簡短說明或快速設定，點擊外部即可關閉。
              </p>
            </PopoverContent>
          </Popover>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>分頁導覽</CardTitle>
          <CardDescription>
            官方 Pagination，含頁碼、省略號與目前頁標示
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p role="status" className="text-sm text-muted-foreground">
            目前第 {page} 頁，共 12 頁
          </p>
          <DataPagination page={page} count={12} onChange={setPage} />
        </CardContent>
      </Card>
    </div>
  )
}
