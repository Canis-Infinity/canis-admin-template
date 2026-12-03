"use client"
import { ProfileForm } from "@/features/profile"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
export function FormsDemo() {
  return (
    <Tabs defaultValue="form">
      <TabsList aria-label="元件分類">
        <TabsTrigger value="form">表單</TabsTrigger>
        <TabsTrigger value="feedback">提示與互動</TabsTrigger>
      </TabsList>
      <TabsContent value="form" className="mt-4">
        <ProfileForm />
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
                  本頁表單與偏好設定共用資料，儲存後會保留於目前瀏覽器。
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
