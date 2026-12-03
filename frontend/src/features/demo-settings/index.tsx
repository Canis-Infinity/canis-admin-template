"use client"
import { useState } from "react"
import { saveDemoFiles } from "@/lib/demo-files"
import { notifyDemoDataChanged } from "@/hooks/use-demo-data"
import { downloadJson } from "@/lib/download-json"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
const keys = [
  "access",
  "profile",
  "gallery",
  "tasks",
  "grid",
  "inputs",
  "feedback",
  "basic-tasks",
].map((name) => `admin-studio:${name}:v1`)
export function DemoDataSettings() {
  const [confirm, setConfirm] = useState(false)
  const [message, setMessage] = useState("")
  return (
    <Card>
      <CardHeader>
        <CardTitle>示範資料管理</CardTitle>
        <CardDescription>
          備份本機資料，或將使用者、角色與元件示範還原至初始內容。字典與外觀設定不受影響。JSON
          備份不含附件，附件可至輸入與上傳頁逐一下載。
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            onClick={() => {
              try {
                downloadJson("admin-demo-backup.json", {
                  version: 1,
                  exportedAt: new Date().toISOString(),
                  entries: Object.fromEntries(
                    keys.map((key) => [key, localStorage.getItem(key)])
                  ),
                })
                setMessage("備份檔已產生。")
              } catch {
                setMessage("無法讀取本機資料，請確認瀏覽器儲存設定。")
              }
            }}
          >
            匯出本機備份
          </Button>
          <Button variant="outline" onClick={() => setConfirm(true)}>
            重設示範資料
          </Button>
        </div>
        <p role="status" className="text-sm text-muted-foreground">
          {message}
        </p>
        <AlertDialog open={confirm} onOpenChange={setConfirm}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>重設所有示範資料？</AlertDialogTitle>
              <AlertDialogDescription>
                將清除目前瀏覽器保存的使用者、角色、個人資料、上傳檔案與元件示範設定。建議先下載備份，此操作無法復原。
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <Button
                variant="destructive"
                onClick={async () => {
                  try {
                    await saveDemoFiles([])
                    keys.forEach((key) => localStorage.removeItem(key))
                    notifyDemoDataChanged()
                    setMessage("示範資料已還原。")
                    setConfirm(false)
                  } catch {
                    setMessage("重設未完全完成，請確認瀏覽器儲存設定。")
                    notifyDemoDataChanged()
                  }
                }}
              >
                確認重設
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  )
}
