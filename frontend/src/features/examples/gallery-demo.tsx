"use client"
import { z } from "zod"
import { useDemoData } from "@/hooks/use-demo-data"
import { downloadJson } from "@/lib/download-json"
import Link from "next/link"
import { zhTW } from "date-fns/locale"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { QRCode, QRCodeSvg } from "@/components/ui/qr-code"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip"
import { ArrowRight, Plus, Check, Copy, Download } from "lucide-react"
import { toast } from "@/components/ui/toast"
const gallerySchema = z.object({
  date: z.string().nullable(),
  progress: z.number().min(0).max(100),
  weekly: z.boolean(),
  updates: z.boolean(),
  email: z.boolean(),
})
const gallerySeed = {
  date: "2026-12-03",
  progress: 65,
  weekly: true,
  updates: true,
  email: false,
}
export function GalleryDemo() {
  const { data, setData, error } = useDemoData(
    "admin-studio:gallery:v1",
    gallerySchema,
    gallerySeed
  )
  const date = data.date ? new Date(`${data.date}T12:00:00`) : undefined
  const progress = data.progress
  function setProgress(value: number) {
    setData((previous) => ({ ...previous, progress: value }))
  }
  function setDate(value: Date | undefined) {
    setData((previous) => ({
      ...previous,
      date: value
        ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`
        : null,
    }))
  }

  return (
    <div className="grid items-start gap-5 md:grid-cols-2 2xl:grid-cols-3">
      {error && (
        <p role="alert" className="text-sm text-destructive md:col-span-2">
          {error}
        </p>
      )}
      <Card>
        <CardHeader>
          <CardTitle>作業目標</CardTitle>
          <CardDescription>Progress、Button 與狀態資訊</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-3xl font-semibold">{progress}%</p>
          <Progress value={progress} aria-label="目標完成度" />
          <p className="text-sm text-muted-foreground">
            已完成 {progress} 項，共 100 項作業
          </p>
        </CardContent>
        <CardFooter>
          <Button
            variant="outline"
            disabled={progress === 100}
            onClick={() => setProgress(Math.min(100, progress + 1))}
          >
            <Plus />
            完成一項
          </Button>
        </CardFooter>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>安排日期</CardTitle>
          <CardDescription>Calendar 單日選取</CardDescription>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            locale={zhTW}
            defaultMonth={new Date(2026, 11, 1)}
            selected={date}
            onSelect={setDate}
            className="mx-auto w-fit"
          />
          <p
            role="status"
            className="mt-4 text-center text-sm text-muted-foreground"
          >
            {date ? date.toLocaleDateString("zh-TW") : "尚未選擇日期"}
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>通知偏好</CardTitle>
          <CardDescription>Field、Switch 與 Separator</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {[
            ["weekly", "每週摘要", "每週整理作業進度與待辦事項。"],
            ["updates", "系統更新", "接收維護與版本更新通知。"],
            ["email", "電子郵件通知", "這是畫面示範，不會寄送郵件。"],
          ].map(([id, title, description], i) => (
            <div key={id} className="space-y-4">
              <Field orientation="horizontal">
                <div className="flex-1">
                  <FieldLabel htmlFor={id}>{title}</FieldLabel>
                  <FieldDescription>{description}</FieldDescription>
                </div>
                <Switch
                  id={id}
                  checked={data[id as "weekly" | "updates" | "email"]}
                  onCheckedChange={(checked) => {
                    setData((previous) => ({ ...previous, [id]: checked }))
                  }}
                />
              </Field>
              {i < 2 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>團隊動態</CardTitle>
          <CardDescription>Avatar 與語意狀態標籤</CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {[
            ["王", "王小明", "更新網站資訊", "已完成"],
            ["李", "李佳蓉", "整理通知內容", "處理中"],
            ["陳", "陳志偉", "確認匯入資料", "待處理"],
          ].map(([initial, name, task, status]) => (
            <div key={name} className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>{initial}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{name}</p>
                <p className="truncate text-xs text-muted-foreground">{task}</p>
              </div>
              <Badge
                variant="secondary"
                className={
                  status === "已完成"
                    ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
                    : status === "處理中"
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                      : ""
                }
              >
                {status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>掃描開啟文件</CardTitle>
          <CardDescription>Dice UI QR Code</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <QRCode value="https://ui.shadcn.com" size={160} margin={4}>
            <QRCodeSvg role="img" aria-label="shadcn 官方文件 QR Code" />
          </QRCode>
          <p className="text-xs text-muted-foreground">連至 shadcn 官方文件</p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>常用操作</CardTitle>
          <CardDescription>Button variants 與 Tooltip</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button
            onClick={() => {
              if (!setData(data)) toast.add({ title: "目前設定已儲存" })
            }}
          >
            <Check />
            儲存設定
          </Button>
          <Button
            variant="secondary"
            onClick={() =>
              downloadJson("workspace-summary.json", {
                progress,
                date: data.date,
              })
            }
          >
            下載摘要
          </Button>
          <Button
            variant="outline"
            onClick={() => downloadJson("workspace-preferences.json", data)}
          >
            <Download />
            匯出
          </Button>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="複製範例"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        JSON.stringify(data, null, 2)
                      )
                      toast.add({ title: "已複製目前設定" })
                    } catch {
                      toast.add({
                        title: "無法存取剪貼簿",
                        description: "請允許剪貼簿權限，或使用匯出功能。",
                        type: "error",
                      })
                    }
                  }}
                />
              }
            >
              <Copy />
            </TooltipTrigger>
            <TooltipContent>複製內容範例</TooltipContent>
          </Tooltip>
          <Button disabled>無法操作</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>載入骨架</CardTitle>
          <CardDescription>Skeleton 的內容佔位</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-28 w-full" />
          <span className="sr-only">骨架元件展示</span>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>進階資料管理</CardTitle>
          <CardDescription>完整資料表與可編輯網格</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm leading-6 text-muted-foreground">
            Data Table 提供篩選、勾選、欄位顯示與分頁。Data Grid
            展示大量資料虛擬捲動與鍵盤編輯。
          </p>
        </CardContent>
        <CardFooter className="flex-wrap gap-2">
          <Button
            nativeButton={false}
            role="link"
            render={<Link href="/components/data-table" />}
          >
            Data Table
            <ArrowRight />
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            role="link"
            render={<Link href="/components/data-grid" />}
          >
            Data Grid
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
