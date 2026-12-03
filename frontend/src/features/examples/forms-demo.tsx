"use client"
import { useState } from "react"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldGroup,
  FieldError,
} from "@/components/ui/field"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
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
const schema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "請填寫顯示名稱")
    .max(50, "名稱不可超過 50 字"),
  email: z.email("請填寫有效的電子郵件"),
})
export function FormsDemo() {
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  return (
    <Tabs defaultValue="form">
      <TabsList aria-label="元件分類">
        <TabsTrigger value="form">表單</TabsTrigger>
        <TabsTrigger value="feedback">提示與互動</TabsTrigger>
      </TabsList>
      <TabsContent value="form" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>個人資料表單</CardTitle>
            <CardDescription>
              示範欄位驗證與開關；送出不會儲存資料。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="max-w-xl"
              onSubmit={(e) => {
                e.preventDefault()
                const result = schema.safeParse(
                  Object.fromEntries(new FormData(e.currentTarget))
                )
                setError(result.success ? "" : result.error.issues[0].message)
                setMessage(
                  result.success ? "驗證通過，這是表單示範，資料未儲存。" : ""
                )
              }}
              noValidate
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="demo-name">顯示名稱</FieldLabel>
                  <Input id="demo-name" name="name" placeholder="王小明" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="demo-email">電子郵件</FieldLabel>
                  <Input
                    id="demo-email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="demo-bio">個人簡介</FieldLabel>
                  <Textarea
                    id="demo-bio"
                    placeholder="簡單介紹你的工作內容"
                    maxLength={500}
                  />
                  <FieldDescription>最多 500 字。</FieldDescription>
                </Field>
                <Field orientation="horizontal">
                  <FieldLabel htmlFor="demo-notify">接收作業通知</FieldLabel>
                  <Switch id="demo-notify" defaultChecked />
                </Field>
                <FieldError>{error}</FieldError>
                <p role="status" className="text-sm text-muted-foreground">
                  {message}
                </p>
                <div className="flex gap-2">
                  <Button type="submit">儲存變更</Button>
                  <Button
                    type="reset"
                    variant="outline"
                    onClick={() => {
                      setMessage("")
                      setError("")
                    }}
                  >
                    重設
                  </Button>
                </div>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="feedback" className="mt-4 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>標籤與提示</CardTitle>
            <CardDescription>用文字與語意配色區別狀態。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">草稿</Badge>
              <Badge className="bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                處理中
              </Badge>
              <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                已完成
              </Badge>
              <Badge className="bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300">
                失敗
              </Badge>
            </div>
            <Alert>
              <AlertTitle>資料更新提示</AlertTitle>
              <AlertDescription>
                這是一般訊息，使用中性色，避免與主要操作競爭。
              </AlertDescription>
            </Alert>
            <Dialog>
              <DialogTrigger render={<Button variant="outline" />}>
                開啟對話框
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>操作確認範例</DialogTitle>
                  <DialogDescription>
                    可使用
                    Escape、關閉按鈕或下方按鈕返回。對話框保留元件原有的動畫與焦點管理。
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose render={<Button />}>知道了</DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>常見問題</CardTitle>
            <CardDescription>使用可收合區塊整理說明內容。</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion>
              <AccordionItem value="data">
                <AccordionTrigger>示範資料會儲存嗎？</AccordionTrigger>
                <AccordionContent>
                  本頁表單不會儲存。只有字典設定示範會保留於目前瀏覽器。
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="theme">
                <AccordionTrigger>是否支援深色模式？</AccordionTrigger>
                <AccordionContent>
                  所有範例共用主題變數，可透過頂部列切換淺色、深色與系統模式。
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
