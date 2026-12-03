import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Palette,
  Layers3,
  LayoutDashboard,
} from "lucide-react"
import { PageHeading } from "@/components/shared/page-heading"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card"
import { navigation } from "@/config/navigation"
import { Badge } from "@/components/ui/badge"
import { ChartsDemo } from "@/features/examples/charts-demo"
export const metadata: Metadata = { title: "工作總覽" }
export default function DashboardPage() {
  return (
    <>
      <PageHeading title="工作總覽" description="掌握日常作業，從這裡開始。">
        <Button
          nativeButton={false}
          role="link"
          render={<Link href="/dictionaries" />}
        >
          <BookOpen />
          管理字典
        </Button>
      </PageHeading>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "共用頁面",
            value: String(navigation.length),
            note: "工作空間、元件展示與帳號範例",
            icon: LayoutDashboard,
          },
          {
            label: "字典設定",
            value: "JSON",
            note: "依分類維護共用參數",
            icon: BookOpen,
          },
          {
            label: "顯示主題",
            value: "3 種模式",
            note: "淺色、深色與跟隨系統",
            icon: Palette,
          },
        ].map(({ label, value, note, icon: Icon }) => (
          <Card key={label}>
            <CardHeader>
              <CardDescription>{label}</CardDescription>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">{value}</p>
              <p className="mt-2 text-xs text-muted-foreground">{note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <ChartsDemo compact />
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {[
          {
            href: "/dictionaries",
            title: "字典檔設定",
            description: "依分類管理唯一鍵值、說明與 JSON 內容。",
            icon: BookOpen,
          },
          {
            href: "/components/tables",
            title: "資料表展示",
            description: "搜尋、排序、分頁與狀態標籤的互動範例。",
            icon: LayoutDashboard,
          },
          {
            href: "/states",
            title: "頁面狀態",
            description: "預覽載入、找不到頁面與服務異常畫面。",
            icon: Layers3,
          },
        ].map(({ href, title, description, icon: Icon }) => (
          <Card key={href}>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardAction>
                <Icon className="size-4 text-muted-foreground" />
              </CardAction>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button
                variant="ghost"
                nativeButton={false}
                role="link"
                render={<Link href={href} />}
              >
                查看範例
                <ArrowRight />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
        <Badge variant="secondary">範本環境</Badge>
        <span>圖表為示範資料；帳號頁面尚未連接驗證服務。</span>
      </div>
    </>
  )
}
