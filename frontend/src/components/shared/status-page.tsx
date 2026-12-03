import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, SearchX, ServerCrash, Wrench } from "lucide-react"
const content = {
  "404": {
    title: "這個頁面不在這裡",
    description:
      "頁面可能已移動、刪除，或網址輸入有誤。讓我們帶你回到工作空間。",
    icon: SearchX,
  },
  "500": {
    title: "系統暫時出了點狀況",
    description: "目前無法完成頁面載入。請再試一次，或稍後回來繼續操作。",
    icon: ServerCrash,
  },
  "503": {
    title: "服務暫時無法使用",
    description: "服務正在維護或暫時忙碌中。請稍後再試，謝謝你的耐心等候。",
    icon: Wrench,
  },
}
export function StatusPage({
  code,
  action,
}: {
  code: keyof typeof content
  action?: React.ReactNode
}) {
  const { title, description, icon: Icon } = content[code]
  return (
    <section className="flex min-h-[60svh] flex-col items-center justify-center text-center">
      <div className="relative mb-7 flex size-24 items-center justify-center rounded-3xl border border-border bg-muted text-foreground">
        <Icon className="size-10" strokeWidth={1.5} />
        <Badge
          variant="outline"
          className="absolute -right-4 -bottom-3 bg-background font-mono"
        >
          {code}
        </Badge>
      </div>
      <p className="mt-3 text-xs tracking-[0.2em] text-muted-foreground">
        {code === "404" ? "找不到頁面" : "服務異常"}
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
        {title}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
        {description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {action}
        <Button
          variant="outline"
          nativeButton={false}
          role="link"
          render={<Link href="/dashboard" />}
        >
          <ArrowLeft className="size-4" />
          返回工作總覽
        </Button>
      </div>
    </section>
  )
}
