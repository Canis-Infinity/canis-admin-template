import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeading } from "@/components/shared/page-heading"
import { ErrorDemo } from "@/components/shared/error-demo"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
export const metadata: Metadata = { title: "頁面狀態" }
export default function StatesPage() {
  return (
    <>
      <PageHeading
        title="頁面狀態"
        description="預覽共用的載入與錯誤畫面，讓異常情況也有一致的操作體驗。"
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {[
          {
            code: "loading",
            title: "載入中",
            description: "以骨架畫面提示內容正在準備。",
          },
          {
            code: "404",
            title: "找不到頁面",
            description: "提供明確說明與返回工作空間的入口。",
          },
          {
            code: "500",
            title: "系統錯誤",
            description: "發生未預期錯誤時，提供重試操作。",
          },
          {
            code: "503",
            title: "服務暫停",
            description: "維護或服務暫時忙碌時的提示畫面。",
          },
        ].map((item) => (
          <Card key={item.code}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-mono text-4xl font-semibold tracking-tight">
                {item.code === "loading" ? "•••" : item.code}
              </p>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                nativeButton={false}
                role="link"
                render={<Link href={`/states/${item.code}`} />}
              >
                預覽{item.title}
                <ArrowRight />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <Card className="mt-6">
        <CardContent className="flex flex-wrap items-center gap-4">
          <ErrorDemo />
          <p className="text-xs leading-6 text-muted-foreground">
            此操作會觸發真正的頁面錯誤邊界，可用「重新嘗試」恢復。預覽頁本身不代表
            HTTP 錯誤回應。
          </p>
        </CardContent>
      </Card>
    </>
  )
}
